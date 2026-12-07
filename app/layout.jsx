import './globals.css';
import 'katex/dist/katex.min.css';
import MusicProvider from '../components/MusicProvider';
import BackBar from '../components/BackBar';

export const metadata = {
  title: 'shrrrrrrrr',
  description: '记录学习、技术与生活',
  icons: { icon: '/avatar.png' }
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <div className="bg" aria-hidden="true">
          <span className="blob blob-1" />
          <span className="blob blob-2" />
          <span className="blob blob-3" />
        </div>
        <MusicProvider>
          <BackBar />
          {children}
        </MusicProvider>
      </body>
    </html>
  );
}
