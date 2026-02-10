"use client"

export default function Login() {
    return (
        <div className="flex min-h-screen flex-col items-center justify-center">

            {/* Login Card */}
            <div className="rounded-lg shadow-2xl p-8 w-full max-w-md" style={{backgroundColor: '#FFFFFF'}}>

                {/* Logo/Header Section */}
                <div className="mb-5">  
                    <img src="assets/images/bodega-logo 1.png" alt="Bodega Smart Logo" className="w-full h-28 mx-auto" />
                </div>

                {/* Login Title */}
                <div className="text-center mb-5">
                    <h2 className="text-light"
                    style={{color: '#63625F'}}>
                        Login to your Bodega Smart account
                    </h2>
                </div>

                {/* Login Form */}
                <form className="space-y-6">
                    {/* User ID Field */}
                    <div>
                        <label htmlFor="userid" className="block text-sm font-medium mb-2">
                            USER ID
                        </label>
                        <input
                            type="text"
                            id="userid"
                            name="userid"
                            placeholder="Enter your User ID"
                            className="w-full p-3 border border-gray-200 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                        />
                    </div>

                    {/* Password Field */}
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium mb-2">
                            PASSWORD
                        </label>
                        <input  
                            type="password"
                            id="password"
                            name="password"
                            placeholder="Enter your password"
                            className="w-full p-3 border border-gray-200 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
                        />
                    </div>

                    {/* Remember Me & Forgot Password */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <input
                                type="checkbox"
                                id="remember"
                                name="remember"
                                className="h-4 w-4 rounded border-gray-600 bg-gray-700 text-blue-600 focus:ring-blue-500"
                            />
                            <label htmlFor="remember" className="ml-2 text-sm">
                                Remember Me
                            </label>
                        </div>
                        <a href="#" className="text-sm">
                            Forgot your password?   
                        </a>
                    </div>

                    {/* Login Button */}
                    <div className="flex items-center justify-center">
                        <button
                            type="submit"
                            className="rounded-md w-80 p-2 text-white font-bold"
                            style={{ backgroundColor: '#171717'}}
                        >
                            Login
                        </button>
                    </div>

                    {/* Sign Up Link */}
                    <div className="text-center pt-4 border-t border-gray-700">
                        <p className="text-sm"
                        style={{color: '#63625F'}}>
                            Don't have an account?{" "}
                            <a href="#" className="underline"> 
                                Contact your administrator
                            </a>
                        </p>
                    </div>
                </form>
            </div>

        </div>
    );
}