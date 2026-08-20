import { inject, signal } from "@angular/core";
import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { CourseService } from "../services/course.service";
import { catchError, EMPTY } from "rxjs";
import { removeEntity, setAllEntities, withEntities } from "@ngrx/signals/entities";
import { Course } from "../models/course.model";

export const CourseStore = signalStore(
    { providedIn: 'root'},
    withEntities<Course>(),
    withState({ 
        isLoading: false,
        error: null as string | null 
    }),
    withMethods((store, svc = inject(CourseService)) => ({
        // Add this method to load courses into the store
        loadAll() {
            patchState(store, { isLoading: true, error: null });
            svc.getAll().pipe(
                catchError(err => {
                    patchState(store, { error: 'Failed to load courses.', isLoading: false });
                    return EMPTY;
                })
            ).subscribe(courses => {
                patchState(store, setAllEntities(courses), { isLoading: false });
            });
        },

        deleteCourse(id: number) {
            const previousSnapshot = store.entities();

            patchState(store, removeEntity(id));

            svc.delete(id).pipe(
                catchError(err => {
                    patchState(store, setAllEntities(previousSnapshot));
                    patchState(store, {
                        error: 'Cannot delete course: active student enrollments exist.'
                    });
                    return EMPTY;
                })
            ).subscribe();
        }
    }))
);