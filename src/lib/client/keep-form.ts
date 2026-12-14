"use client";

import { startTransition, type FormEvent } from "react";

/**
 * React 19 réinitialise un formulaire après chaque action serveur, ce qui efface
 * la saisie lorsque la validation échoue. Ce gestionnaire soumet le formulaire
 * dans une transition sans réinitialisation : les valeurs restent affichées.
 */
export function keepValues(dispatch: (form: FormData) => void) {
  return (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    startTransition(() => dispatch(data));
  };
}
