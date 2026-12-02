"use client";

import React from "react";

export const renderMarkdownToHtml = (markdownText: string) => {
  if (!markdownText) return "";

  let html = markdownText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Headings
  html = html.replace(
    /^### (.*$)/gim,
    '<h3 class="text-lg font-bold text-neutral-900 mt-6 mb-2.5">$1</h3>'
  );
  html = html.replace(
    /^## (.*$)/gim,
    '<h2 class="text-xl sm:text-2xl font-bold text-neutral-900 mt-8 mb-3.5 pb-2 border-b border-neutral-100">$1</h2>'
  );
  html = html.replace(
    /^# (.*$)/gim,
    '<h1 class="text-2xl sm:text-3xl font-black text-neutral-900 mt-10 mb-4">$1</h1>'
  );

  // Bold & Italic & Strike
  html = html.replace(
    /\*\*(.*?)\*\*/gim,
    '<strong class="font-bold text-neutral-900">$1</strong>'
  );
  html = html.replace(/\*(.*?)\*/gim, '<em class="italic">$1</em>');
  html = html.replace(
    /~~(.*?)~~/gim,
    '<del class="line-through text-neutral-400">$1</del>'
  );
  html = html.replace(
    /__(.*?)__/gim,
    '<u class="underline decoration-neutral-400">$1</u>'
  );

  // Blockquotes
  html = html.replace(
    /^\> (.*$)/gim,
    '<blockquote class="border-l-4 border-[#e07548] bg-neutral-50 pl-4 py-2 my-4 text-neutral-700 italic rounded-r-lg">$1</blockquote>'
  );

  // Bullet & numbered lists
  html = html.replace(
    /^\s*-\s+(.*$)/gim,
    '<li class="list-disc ml-6 my-1">$1</li>'
  );
  html = html.replace(
    /^\s*\*\s+(.*$)/gim,
    '<li class="list-disc ml-6 my-1">$1</li>'
  );
  html = html.replace(
    /^\s*\d+\.\s+(.*$)/gim,
    '<li class="list-decimal ml-6 my-1">$1</li>'
  );

  // Paragraphs
  html = html.replace(/\n{2,}/g, '</p><p class="my-3 leading-relaxed text-neutral-700">');
  return `<p class="my-2 leading-relaxed text-neutral-700">${html}</p>`;
};

const sanitizeRichHtml = (rawHtml: string): string => {
  return rawHtml
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, "")
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, "")
    .replace(/\son\w+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi, "")
    .replace(/javascript:/gi, "");
};

interface PolicyRendererProps {
  content: string;
}

export const PolicyContentRenderer: React.FC<PolicyRendererProps> = ({ content }) => {
  const isHtmlContent = /<\/?[a-z][\s\S]*>/i.test(content || "");
  const renderedHtml = isHtmlContent
    ? sanitizeRichHtml(content)
    : renderMarkdownToHtml(content);

  return (
    <div
      className="prose prose-neutral max-w-none text-sm sm:text-base leading-relaxed text-neutral-700 [&_p]:my-3 [&_h1]:text-2xl [&_h1]:font-black [&_h1]:mt-8 [&_h1]:mb-4 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:mt-7 [&_h2]:mb-3 [&_h2]:pb-2 [&_h2]:border-b [&_h2]:border-neutral-100 [&_h3]:text-lg [&_h3]:font-bold [&_h3]:mt-5 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:ml-6 [&_ol]:list-decimal [&_ol]:ml-6 [&_li]:my-1"
      dangerouslySetInnerHTML={{ __html: renderedHtml }}
    />
  );
};
