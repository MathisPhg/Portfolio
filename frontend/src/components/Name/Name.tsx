import type { MouseEventHandler } from "react"

type NameProps = {
    globalStyle?: string
    Title?: string
    subTitle?: string
    event?: MouseEventHandler<HTMLButtonElement>
}

export default function Name({ globalStyle, Title, subTitle, event }: NameProps) {

    return (
        <>
        <button className= {`flex flex-col items-center  ${globalStyle}`} onClick={event}>
            <h1 className={`text-3xl font-bold whitespace-nowrap ${Title}`}>
                Mathis Phuong
            </h1>
            <p className={`${subTitle}`}>Dev Web</p>
        </button>
        </>

    )
}
