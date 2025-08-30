import {useEffect} from 'react'
import { useLocation, useNavigate } from 'react-router'
import { usePuterStore } from '~/lib/puter'

export const meta: () => any = () => ([
    {title: 'CVision | Auth'},
    {name: 'description', content: 'Login to your account'},
])

const auth = () => {
    const {isLoading, auth} = usePuterStore(); // coming from puter.ts from the usePuterStore part
    const location = useLocation();  // gives us the currnet URL info 
    // Ex=> if URL is: http://localhost:3000/login?next=/dashboard
    // location.search === "?next=/dashboard"
    // so it will split it into: ["?","/dashboard"] and then we are picking [1] index

    const next = location.search.split('next=')[1];
    const navigate = useNavigate();  // Gives us a navigate function to programmatically move to another route.

    useEffect(() => {
      if(auth.isAuthenticated) navigate(next);  // if user is authenticated then he will move to next page otherwise don't 
    }, [auth.isAuthenticated, next])
    
  return (
    <main className="bg-[url('/images/bg-auth.svg')] bg-cover min-h-screen flex items-center justify-center">
        <div className="gradient-border shadow-lg">
            <section className="flex flex-col gap-8 bg-white rounded-2xl p-10">
                <div className="flex flex-col items-center gap-2 text-center">
                    <h1>Welcome</h1>
                    <h2>Login to Continue your job journey</h2>
                </div>
                <div>
                    {isLoading ? (
                        <button className='auth-button animate-pulse'>
                            <p>Signing you in...</p>
                        </button>
                    ) : (
                        <>
                            {auth.isAuthenticated ? (
                                <button className='auth-button' onClick={auth.signOut}>
                                    <p>Log Out</p>
                                </button>
                            ) : (
                                <button className='auth-button' onClick={auth.signIn}>
                                    <p>Login</p>
                                </button>
                            )}
                        </>
                    )}
                </div>
            </section>
        </div>
    </main>
  )
}

export default auth
