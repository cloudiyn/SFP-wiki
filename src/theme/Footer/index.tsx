import React, {type ReactNode} from 'react';
import Footer from '@theme-original/Footer';
import useBaseUrl from '@docusaurus/useBaseUrl';
import type FooterType from '@theme/Footer';
import type {WrapperProps} from '@docusaurus/types';

type Props = WrapperProps<typeof FooterType>;

/** 页脚下方追加备案信息（国徽 + 备案号，点击跳工信部备案系统） */
function BeianBar(): ReactNode {
  const emblem = useBaseUrl('/img/beian-emblem.png');

  return (
    <div className="sfp-beian">
      <div className="sfp-beian__inner">
        <img src={emblem} alt="中华人民共和国国徽" width={20} height={20} loading="lazy" />
        <a href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
          苏ICP备2026054751号-1
        </a>
      </div>
    </div>
  );
}

export default function FooterWrapper(props: Props): ReactNode {
  return (
    <>
      <Footer {...props} />
      <BeianBar />
    </>
  );
}
