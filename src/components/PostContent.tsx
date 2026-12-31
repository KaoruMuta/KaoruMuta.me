import Script from 'next/script';
import { useRef } from 'react';
import type { PostPropsType } from '../types/PostPropsType';

const PostContent = ({ content }: Pick<PostPropsType, 'content'>) => {
  const article = useRef<HTMLElement>(null);

  return (
    <>
      <article
        ref={article}
        className="py-4 max-w-none prose prose-indigo xl:prose-lg"
        dangerouslySetInnerHTML={{ __html: content }}
      />
      {typeof content === 'string' && content.includes('<blockquote class="twitter-tweet"') && (
        <Script
          src="https://platform.x.com/widgets.js"
          onReady={() => {
            if (article.current) window.twttr?.widgets?.load(article.current);
          }}
        />
      )}
    </>
  );
};

export default PostContent;
