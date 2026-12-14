import type { ComponentChildren } from 'preact';
import { APP_VERSION } from '@shared/app-version';
import { BRAND_NAME, BRAND_PRODUCT } from '@/lib/brand';

interface StandalonePageFrameProps {
  title: string;
  eyebrow?: ComponentChildren;
  titleAccessory?: ComponentChildren;
  children: ComponentChildren;
}

export default function StandalonePageFrame(props: StandalonePageFrameProps) {
  return (
    <div className="standalone-shell">
      <div className="standalone-brand standalone-brand-outside">
        <img src="/nodewarden-logo.svg" alt="" className="standalone-brand-logo" />
        <div>
          <span className="standalone-brand-wordmark">{BRAND_NAME} <span className="brand-wordmark-product">{BRAND_PRODUCT}</span></span>
        </div>
      </div>

      <div className="auth-card">
        {props.eyebrow && <div className="standalone-eyebrow">{props.eyebrow}</div>}
        <div className="standalone-title-row">
          <h1 className="standalone-title">{props.title}</h1>
          {props.titleAccessory}
        </div>
        {props.children}
      </div>

      <div className="standalone-footer">
        <a href="https://machonshilo.org/" target="_blank" rel="noreferrer">{BRAND_NAME}</a>
        <span> | </span>
        <a href="https://github.com/shuaiplus/NodeWarden" target="_blank" rel="noreferrer">Powered by NodeWarden</a>
        <span> | </span>
        <a
          href="https://github.com/machonshilo/nodewarden"
          target="_blank"
          rel="noreferrer"
          className="standalone-version"
        >
          v{APP_VERSION}
        </a>
      </div>
    </div>
  );
}
