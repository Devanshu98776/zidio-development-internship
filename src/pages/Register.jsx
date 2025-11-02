// src/pages/Register.jsx


import AuthForm from '../components/AuthForm';
import Navbar from '../components/Navbar';

export default function Register() {
  axios.post("http://localhost:5000/api/register", formData)
  .then(res => {
    alert(res.data.message);
  })
  .catch(err => {
    alert("Something went wrong!");
  });
  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-50 to-blue-100">
      <Navbar />
      <div className="flex justify-center items-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="w-full max-w-md sm:max-w-lg lg:max-w-xl">
          <AuthForm isLogin={false} />
        </div>
      </div>
    </div>
  );
}
