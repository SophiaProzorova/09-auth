"use client";

import { useId } from "react";
import { toast } from "react-hot-toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { createNote } from "@/lib/api/clientApi";
import { NOTE_CATEGORIES } from "@/lib/constants";
import { type NoteFormValues } from "@/types/note";
import { Formik, Form, Field, ErrorMessage } from "formik";

import { Schema } from "./FormSchema";

import css from "./NoteForm.module.css";
import { useRouter } from "next/navigation";

const initialValues: NoteFormValues = {
    title: "",           
    content: "",
    tag: NOTE_CATEGORIES[0].name,
}

const NoteForm = () => {
    const fieldId = useId();
    const queryClient = useQueryClient();
    const categories = NOTE_CATEGORIES;
    const router = useRouter();

    const addNewNoteMutation = useMutation({
        mutationFn: async ({...note}: NoteFormValues) => createNote(note),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['note']});
            router.push('/notes/filter/all');
        },
        onError(error) {
            toast.error(error.message)
        },
    })
    const handleCancel = () => router.push('/notes/filter/all');

    return (
        <Formik 
            initialValues={initialValues} 
            validationSchema={Schema}
            onSubmit={(values)=>addNewNoteMutation.mutate(values)}
        >
            <Form className={css.form}>
                <div className={css.formGroup}>
                    <label htmlFor={`${fieldId}-title`}>Title</label>
                    <Field id={`${fieldId}-title`} type="text" name="title" className={css.input} />
                    <ErrorMessage component="span" name="title" className={css.error} />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor={`${fieldId}-content`}>Content</label>
                    <Field
                        as="textarea"
                        id={`${fieldId}-content`}
                        name="content"
                        rows={8}
                        className={css.textarea}
                    />
                    <ErrorMessage component="span" name="content" className={css.error} />
                </div>

                <div className={css.formGroup}>
                    <label htmlFor={`${fieldId}-tag`}>Tag</label>
                    <Field as="select" id={`${fieldId}-tag`} name="tag" className={css.select}>
                        {categories.map((category) => (
                            <option key={category.id} value={category.id}>
                                {category.name}
                            </option>
                        ))}
                    </Field>
                    <ErrorMessage component="span" name="tag" className={css.error} />
                </div>

                <div className={css.actions}>
                    <button type="button" className={css.cancelButton} onClick={handleCancel}>
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className={css.submitButton}
                        disabled={false}
                    >
                        Create note
                    </button>
                </div>
            </Form>
        </Formik>
    )
}

export default NoteForm
