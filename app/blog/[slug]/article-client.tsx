'use client'

import Link from 'next/link'
import { ArrowLeft, Calendar, User } from 'lucide-react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { useLang } from '@/lib/lang-context'
import {
  ARTICLE_CATEGORY_LABELS,
  formatArticleDate,
  type Article,
  type ArticleCategory,
} from '@/lib/articles'

export default function ArticleClient({ article }: { article: Article }) {
  const { isAr, dir } = useLang()
  const cat = article.category as ArticleCategory
  const catLabel = ARTICLE_CATEGORY_LABELS[cat]
  const body = (isAr ? article.contentAr : article.content).split('\n\n')

  return (
    <main lang={isAr ? 'ar' : 'en'} dir={dir} id="top">
      <Header />

      <article className="blog-article">
        <div className="blog-article-hero">
          {article.coverImage ? (
            <img
              src={article.coverImage}
              alt={isAr ? article.titleAr : article.title}
              className="blog-article-cover"
            />
          ) : null}
          <div className="blog-article-hero-overlay" />
          <div className="blog-article-hero-content">
            <Link href="/blog" className="blog-back">
              <ArrowLeft size={14} />
              {isAr ? 'المدونة' : 'Blog'}
            </Link>
            <span className="blog-article-cat">
              {isAr ? catLabel?.ar : catLabel?.en}
            </span>
            <h1>{isAr ? article.titleAr : article.title}</h1>
            <div className="blog-article-meta">
              <span>
                <Calendar size={14} />
                {formatArticleDate(article.publishedAt, isAr)}
              </span>
              <span>
                <User size={14} />
                {isAr ? article.authorAr : article.author}
              </span>
            </div>
          </div>
        </div>

        <div className="blog-article-body">
          {(isAr ? article.excerptAr : article.excerpt) && (
            <p className="blog-article-lead">{isAr ? article.excerptAr : article.excerpt}</p>
          )}
          {body.map((block, i) => (
            <ArticleBlock key={i} block={block} />
          ))}
        </div>
      </article>

      <Footer />
    </main>
  )
}

/** Bold a short "Label:" prefix so list items scan like the source documents. */
function withLabel(text: string) {
  const idx = text.indexOf(':')
  if (idx > 0 && idx < 70) {
    return (
      <>
        <strong>{text.slice(0, idx + 1)}</strong>
        {text.slice(idx + 1)}
      </>
    )
  }
  return text
}

function ArticleBlock({ block }: { block: string }) {
  const text = block.trim()
  if (!text) return null
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean)

  if (text.startsWith('## ')) return <h2>{text.slice(3)}</h2>

  const img = /^!\[([^\]]*)\]\(([^)]+)\)$/.exec(text)
  if (img) {
    return (
      <figure className="blog-article-figure">
        <img src={img[2]} alt={img[1]} loading="lazy" />
      </figure>
    )
  }

  if (lines.every((l) => l.startsWith('• '))) {
    return (
      <ul>
        {lines.map((l, i) => (
          <li key={i}>{withLabel(l.slice(2))}</li>
        ))}
      </ul>
    )
  }

  if (lines.every((l) => l.startsWith('|'))) {
    const rows = lines.map((l) =>
      l.replace(/^\|/, '').replace(/\|$/, '').split('|').map((c) => c.trim()),
    )
    const [head, ...rest] = rows
    return (
      <div className="blog-article-table">
        <table>
          <thead>
            <tr>{head.map((c, i) => <th key={i}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {rest.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  return <p>{text}</p>
}
