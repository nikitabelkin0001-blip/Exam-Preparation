import Link from "next/link";
export default function Navigation() {
 return (
 <nav >
 <Link href={`/`}>Домой</Link>
 <Link href={`/about`}>О нас</Link>
 <Link href={`/contactPage`}>Контакты</Link>
 </nav>
 );
}