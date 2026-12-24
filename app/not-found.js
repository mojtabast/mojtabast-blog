import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import postStyles from '@/components/Post/Post.module.css'

export const metadata = { title: 'پیدا نشد' }

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main>
        <header className={postStyles.header}>
          <h1>پیدا نشد</h1>
        </header>
        <div className="prose">
          <p>صفحه پیدا نشد</p>
        </div>
      </main>
      <Footer />
    </>
  )
}
