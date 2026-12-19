import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

const projects = {
  en: {
    title: 'Tunghai University course selection system',
    summary: 'For our graduation project at Tunghai University, my teammates and I explored monolithic application development using a course selection system as our case study.',
    source: 'Project source code',
    university: 'Department project listing (Chinese)',
    cv: 'Sean Lin’s CV',
  },
  'zh-TW': {
    title: '單體式系統開發｜以東海大學選課系統為例',
    summary: '這是我和組員在東海大學資訊工程學系的畢業專題。我們以學生選課為例，探討如何用單體式架構開發選課系統。',
    source: '在 GitHub 查看原始碼',
    university: '東海大學資工系專題名錄',
    cv: '林綦祥的履歷',
  },
  'ja-JP': {
    title: '東海大学の履修登録システム',
    summary: '台湾の東海大学の卒業プロジェクトで、チームのメンバーと履修登録システムを題材にモノリシックなアプリケーションの開発に取り組みました。',
    source: 'ソースコードを見る',
    university: '東海大学のプロジェクト一覧（中国語）',
    cv: 'Sean Lin の履歴書',
  },
};

export default function Project() {
  const {i18n: {currentLocale}} = useDocusaurusContext();
  const copy = projects[currentLocale as keyof typeof projects] ?? projects.en;
  return (
    <Layout title={copy.title} description={copy.summary}>
      <main className="container margin-vert--xl">
        <h1>{copy.title}</h1>
        <p>林綦祥 (Sean Lin) · THU</p>
        <p>{copy.summary}</p>
        <ul>
          <li><a href="https://github.com/kirbeee/thu-senior-project">{copy.source}</a></li>
          <li><a href="https://www.cs.thu.edu.tw/web/subject/detail.php?id=35">{copy.university}</a></li>
        </ul>
        <Link to="/cv">{copy.cv}</Link>
      </main>
    </Layout>
  );
}
