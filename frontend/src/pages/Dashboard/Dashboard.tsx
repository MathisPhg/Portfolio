import { useState, type SubmitEvent } from "react"

type FormType = "profil" | "projet" | "contact"
type Field = {
    label: string
    name: string
    type: "text" | "email" | "url" | "textarea" | "file" | "tel"
    placeholder: string
}

const formFields: Record<FormType, Field[]> = {
    profil: [
        {label: "Nom", name: "name", type: "text", placeholder: "Votre nom"},
        {label: "Description", name: "description", type: "textarea", placeholder: "Présentez-vous en quelques mots"},
        {label: "Email", name: "email", type: "email", placeholder: "votre@email.com"},
        {label: "Téléphone", name: "phone", type: "tel", placeholder: "Votre numéro de téléphone"},
        {label: "GitHub", name: "github", type: "url", placeholder: "https://github.com/votre-compte"},
        // {label: "CV", name: "cv", type: "file", placeholder: "https://votre-cv.com"},
        // {label: "Photo de profil", name: "id_picture", type: "file", placeholder: "votreCV.pdf"},
    ],
    projet: [
        {label: "Titre du projet", name: "title", type: "text", placeholder: "Mon projet"},
        {label: "Description", name: "description", type: "textarea", placeholder: "Décrivez le projet"},
    ],
    contact: [
        { label: "Adresse e-mail", name: "email", type: "email", placeholder: "nom@exemple.fr" },
        {label: "Message", name: "message", type: "textarea", placeholder: "Votre message",},
    ],
}

type DashboardProps = {
    onClose: () => void
}

export default function Dashboard({ onClose }: DashboardProps) {
    const [selectedPage, setselectedPage] = useState<FormType | "">("profil")

    const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
        event.preventDefault()
    }

    return (
        <div className="fixed inset-0 z-100 grid place-items-center overflow-y-auto bg-slate-900/55 p-6 backdrop-blur-sm">
            <section
                className="relative max-h-[calc(100vh-3rem)] w-full max-w-xl overflow-y-auto rounded-2xl border border-slate-300 bg-slate-50 p-10 text-slate-800 shadow-2xl max-sm:p-5"
                role="dialog"
                aria-modal="true"
                aria-labelledby="dashboard-title"
            >
                <button
                    className="absolute right-4 top-4 grid size-10 place-items-center rounded-xl border border-slate-300 bg-white text-2xl leading-none text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-800"
                    type="button"
                    onClick={onClose}
                    aria-label="Fermer le tableau de bord"
                >
                    ×
                </button>

                <p className="mb-2 text-xs font-bold uppercase tracking-[0.12em] text-slate-500">
                    Espace de gestion
                </p>
                <h1 id="dashboard-title" className="text-2xl font-bold sm:text-3xl">
                    Modifier le portfolio
                </h1>

                {selectedPage && (
                    <form
                        className="mt-6 grid gap-5 border-t border-slate-200 pt-6"
                        onSubmit={handleSubmit}
                        method="PUT"
                    >
                        {formFields[selectedPage].map((field) => (
                            <div key={field.name}>
                                <label
                                    className="mb-2 block text-sm font-semibold text-slate-700"
                                    htmlFor={field.name}
                                >
                                    {field.label}
                                </label>
                                {field.type === "textarea" ? (
                                    <textarea
                                        className="min-h-28 w-full resize-y rounded-xl border border-slate-300 bg-white px-3 py-3 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-500/20"
                                        id={field.name}
                                        name={field.name}
                                        placeholder={field.placeholder}
                                        rows={4}
                                    />
                                ) : (
                                    <input
                                        className="min-h-12 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-500/20"
                                        id={field.name}
                                        name={field.name}
                                        type={field.type}
                                        placeholder={field.placeholder}
                                    />
                                )}
                            </div>
                        ))}
                        <button
                            className="min-h-12 justify-self-end rounded-xl bg-slate-700 px-5 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-slate-800"
                            type="submit"
                        >
                            Enregistrer
                        </button>
                    </form>
                )}
            </section>
        </div>
    )
}
