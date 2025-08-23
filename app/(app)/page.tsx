import Link from "next/link";
export default function Home() {
  return (
    <div className="font-sans grid  min-h-screen p-8 pb-20 gap-1 sm:p-20">
      <a href="/render1">Render 1(href)</a>
      <a href="/render2">Render 2(href)</a>


      <a href="/users">Users(href)</a>
      <Link href="/users/1">User 1(Link)</Link>
      <Link href="/users/2">User 2(Link)</Link>
      <Link href="/users/3">User 3(Link)</Link>

      <a href="/ssg">SSG(href)</a>
      <a href="/isr">ISR(href)</a>
      <a href="/spa">SPA(href)</a>
      <a href="/ssr">SSR(href)</a>

    </div>
  );
}
