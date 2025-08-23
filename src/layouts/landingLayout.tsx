interface LandingLayoutProps {
  children: React.ReactNode;
}

const LandingLayout: React.FC<LandingLayoutProps> = ({ children }) => {
  return (
    <div>
      <h1>Welcome to the Landing Page</h1>
      {children}
    </div>
  );
};

export default LandingLayout;
