import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';
import type {ReactNode} from 'react';
import {translate} from '@docusaurus/Translate';

export default function Home(): ReactNode {
    const title = translate({id: 'homepage.title', message: "Sean Lin (林綦祥) | Software Engineering, Projects and Blog"});
    const features = [
        {
            title: translate({id: 'homepage.cv', message: "Sean Lin’s CV"}),
            link: '/cv',
            description: translate({id: 'homepage.cv.description', message: "Software testing at ZK Software, a course selection project and AWS certifications."}),
        },
        {
            title: translate({id: 'homepage.docs', message: "Technical notes"}),
            link: '/docs',
            description: translate({id: 'homepage.docs.description', message: "My notes on software engineering and machine learning."}),
        },
        {
            title: translate({id: 'homepage.blog', message: "Blog"}),
            link: '/blog',
            description: translate({id: 'homepage.blog.description', message: "Stories about coding, travel and life in Japan."}),
        },
    ];
    return (
        <Layout title={title} description={title + ' · ' + features[0].description}>
            <header className={styles.heroBanner}>
                <Heading as="h1" className="hero__title">{title}</Heading>
            </header>
            <main>
                <section className={styles.features}>
                    {/* 加入 container 確保內容在大螢幕時不會無限展開，並保持水平置中 */}
                    <div className="container">
                        {/* 使用 row 讓子元素可以水平排列 */}
                        <div className="row">
                            {features.map(({title, link, description}) => (
                                <div key={title} className={clsx('col col--4')}>
                                    <Link to={link} className={clsx('card', styles.featureCard)}>
                                        <div className="card__header">
                                            <h2>{title}</h2>
                                        </div>
                                        <div className="card__body">
                                            <p>{description}</p>
                                        </div>
                                        <div className="card__footer">
                                            <span className="button button--secondary button--block">
                                                {translate({id: 'homepage.more', message: "Explore"})} →
                                            </span>
                                        </div>
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
