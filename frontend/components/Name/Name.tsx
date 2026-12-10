import Link from 'next/link';
import LinkLoading from '../loading/LinkLoading';

type NameProps = {
    globalStyle?: string
    Title?: string
    subTitle?: string
    href: string
}

export default function Name({ globalStyle, Title, subTitle, href }: NameProps) {

    return (
        <>
        
        <Link href={href} className= {`flex flex-col items-center no-underline  ${globalStyle}`}>
            <h1 className={`text-3xl font-bold whitespace-nowrap ${Title}`}>
                Mathis Phuong
            </h1>
            <p className={`${subTitle}`}>Dev Web</p>
        </Link>
        </>

    )
}
