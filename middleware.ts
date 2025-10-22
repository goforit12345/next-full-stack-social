import { 
  clerkMiddleware, 
  createRouteMatcher 
} from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

// 定义需要保护的路由
const isProtectedRoute = createRouteMatcher([
  '/settings(.*)',
  '/dashboard(.*)',
  '/',  // 首页也需要登录
])

// 定义公开路由（不需要登录）
const isPublicRoute = createRouteMatcher([
  '/sign-in(.*)',
  '/sign-up(.*)',
  '/api/webhooks(.*)',
  '/api/webhooks/clerk',
  '/api/public(.*)'
])

export default clerkMiddleware(async (auth, req) => {
  const { userId } = await auth()  // 👈 获取当前用户
  
  // 如果是公开路由，直接放行
  if (isPublicRoute(req)) {
    return NextResponse.next()
  }
  
  // 如果是受保护路由且未登录，重定向到登录页
  if (isProtectedRoute(req) && !userId) {
    const signInUrl = new URL('/sign-in', req.url)
    signInUrl.searchParams.set('redirect_url', req.url)  // 保存原始 URL
    return NextResponse.redirect(signInUrl)
  }
  
  return NextResponse.next()
})

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}