type NameProps = {
    globalStyle?: string
    Title?: string
    subTitle?: string
}

export default function Name({ globalStyle, Title, subTitle }: NameProps) {

    return (
        <>
        <button className= {`flex flex-col items-center  ${globalStyle}`}>
            <h1 className={`text-3xl font-bold whitespace-nowrap ${Title}`}>
                Mathis Phuong
            </h1>
            <p className={`${subTitle}`}>Dev Web</p>
        </button>
        </>

    )
}