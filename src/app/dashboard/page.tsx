"use client"

import { useEffect, useState } from "react"
import { useProtocolStore } from "@/lib/store"
import { DayModeCheckin } from "@/components/day-mode-checkin"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Skull, Minus, Clock, ArrowRight, Home } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ModeToggle } from "@/components/mode-toggle"

export default function DashboardPage() {
  const store = useProtocolStore()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="p-8">正在加载仪表盘...</div>
  }

  const { identity, vision, antiVision, dayLogs } = store

  // Check if user has completed the morning protocol
  if (!identity.desiredIdentity || !identity.refusedIdentity) {
    return (
      <div className="container max-w-2xl mx-auto py-12 flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
        <h1 className="text-3xl font-bold">协议未开始</h1>
        <p className="text-muted-foreground">
          你需要先完成早晨协议来设定你的身份和愿景。
        </p>
        <Link href="/protocol/morning">
          <Button size="lg">
            开始早晨协议 <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container max-w-4xl mx-auto py-8 space-y-8">
      <div className="flex justify-between items-center">
        <Link href="/">
          <Button variant="ghost" size="sm">
            <Home className="mr-2 h-4 w-4" />
            返回首页
          </Button>
        </Link>
        <ModeToggle />
      </div>

      {/* Identity Header */}
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">当前身份</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card className="bg-destructive/5 border-destructive/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-destructive">我拒绝成为</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">{identity.refusedIdentity}</p>
            </CardContent>
          </Card>
          <Card className="bg-green-500/5 border-green-500/20">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-green-600">我正在成为</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-lg font-semibold">{identity.desiredIdentity}</p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Vision Context (Collapsible or compact) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
        <div className="p-4 rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="font-semibold mb-1 flex items-center justify-between">
            <span>反愿景 (地狱)</span>
            <Badge variant="outline">厌恶: {antiVision.disgustLevel}/10</Badge>
          </div>
          <p className="text-muted-foreground line-clamp-3">{antiVision.description}</p>
        </div>
        <div className="p-4 rounded-lg border bg-card text-card-foreground shadow-sm">
          <div className="font-semibold mb-1 flex items-center justify-between">
            <span>愿景 (天堂)</span>
            <Badge variant="outline">渴望: {vision.desireLevel}/10</Badge>
          </div>
          <p className="text-muted-foreground line-clamp-3">{vision.description}</p>
        </div>
      </div>

      {/* Action Area */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight">白天模式</h2>
        <DayModeCheckin />
      </div>

      {/* Timeline */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight">今日记录</h2>
        {dayLogs.length === 0 ? (
          <div className="text-center p-8 border border-dashed rounded-lg text-muted-foreground">
            暂无记录。使用上方的打卡功能来追踪你的一天。
          </div>
        ) : (
          <div className="space-y-4">
            {dayLogs.slice().reverse().map((log) => (
              <Card key={log.id} className="overflow-hidden">
                <div className="flex items-start p-4 gap-4">
                  <div className="mt-1">
                    {log.mood === 'alive' && <Activity className="h-5 w-5 text-green-500" />}
                    {log.mood === 'dead' && <Skull className="h-5 w-5 text-destructive" />}
                    {log.mood === 'neutral' && <Minus className="h-5 w-5 text-muted-foreground" />}
                  </div>
                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-sm text-muted-foreground">{log.question}</p>
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="mr-1 h-3 w-3" />
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                    <p className="text-base">{log.answer}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
