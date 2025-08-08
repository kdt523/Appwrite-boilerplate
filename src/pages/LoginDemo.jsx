import LoginFormComponent from "../components/ui/login-form";

export default function LoginFormDemo() {
  const handleSubmit = (formData) => {
    console.log('Form submitted:', formData);
    alert(`Login attempt with email: ${formData.email}`);
  };

  const handleGoogleLogin = () => {
    console.log('Google login clicked');
    alert('Google login would be initiated here');
  };

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-100 sm:px-4">
      <LoginFormComponent
        onSubmit={handleSubmit}
        onGoogleLogin={handleGoogleLogin}
        loading={false}
        error=""
      />
    </main>
  );
}
