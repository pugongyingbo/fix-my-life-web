import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight, Brain, Gamepad2, Layers } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center p-8 lg:p-24 space-y-12 relative">
      <div className="absolute top-4 right-4">
        <ModeToggle />
      </div>
      {/* Hero Section */}
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-300 bg-gradient-to-b from-zinc-200 pb-6 pt-8 backdrop-blur-2xl dark:border-neutral-800 dark:bg-zinc-800/30 dark:from-inherit lg:static lg:w-auto lg:rounded-xl lg:border lg:bg-gray-200 lg:p-4 lg:dark:bg-zinc-800/30">
          修复人生&nbsp;
          <code className="font-mono font-bold">一日协议</code>
        </p>
      </div>

      <div className="relative flex flex-col items-center justify-center text-center space-y-6 max-w-3xl">
        <h1 className="text-4xl lg:text-6xl font-extrabold tracking-tight">
          如何用一天 <span className="text-primary">修复你的整个人生</span>
        </h1>
        <p className="text-xl text-muted-foreground">
          停止设定目标，开始重置身份。一套结构化的协议，打破你的惯性模式，校准人生方向。
        </p>
        <div className="flex gap-4">
          <Link href="/protocol/morning">
            <Button size="lg" className="text-lg px-8 py-6 h-auto">
              开始协议 <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl">
        <Card>
          <CardHeader>
            <Brain className="h-10 w-10 mb-2 text-primary" />
            <CardTitle>身份 &gt; 行动</CardTitle>
            <CardDescription>
              不要只是“做”更多。要“成为”那个自然而然做正确事情的人。
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Layers className="h-10 w-10 mb-2 text-primary" />
            <CardTitle>系统重置</CardTitle>
            <CardDescription>
              三步协议：早晨心理挖掘，白天模式打断，晚上综合洞见。
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Gamepad2 className="h-10 w-10 mb-2 text-primary" />
            <CardTitle>人生游戏化</CardTitle>
            <CardDescription>
              把你的人生变成一场游戏。升级你的角色，完成主线任务。
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div className="w-full max-w-5xl border-t pt-8 text-center text-sm text-muted-foreground">
        灵感来源：Dan Koe《How to Fix Your Entire Life in 1 Day》
      </div>
    </main>
  );
}
