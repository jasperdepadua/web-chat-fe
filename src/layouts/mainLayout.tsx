import LandingLayout from '@/layouts/landingLayout';
import { Outlet } from 'react-router-dom';

interface MainLayoutProps {
  isAuthenticated?: boolean;
}

const MainLayout: React.FC<MainLayoutProps> = ({ isAuthenticated }) => {
  return (
    <div className="relative min-h-screen w-full bg-white">
      {/* Morning Haze */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
          radial-gradient(circle at 50% 100%, rgba(253, 224, 71, 0.4) 0%, transparent 60%),
          radial-gradient(circle at 50% 100%, rgba(251, 191, 36, 0.4) 0%, transparent 70%),
          radial-gradient(circle at 50% 100%, rgba(244, 114, 182, 0.5) 0%, transparent 80%)
        `,
        }}
      />
      {isAuthenticated ? <LandingLayout children={<Outlet />} /> : <Outlet />}
    </div>
  );
};

export default MainLayout;
