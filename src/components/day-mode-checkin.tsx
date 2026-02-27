"use client"

import { useState, useEffect } from "react"
import { useProtocolStore } from "@/lib/store"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Activity, Skull, Minus } from "lucide-react"

const QUESTIONS = [
  { time: "11:00", text: "你现在在逃避什么？" },
  { time: "13:30", text: "基于过去两小时的行为，观察者会认为你想要什么？" },
  { time: "15:15", text: "你正在朝向愿景还是反愿景前进？" },
  { time: "17:00", text: "你在假装什么“不重要”的事情其实是“最重要”的？" },
  { time: "19:30", text: "你今天做了什么来保护你的旧身份？" },
  { time: "21:00", text: "今天什么时候你最“有活力”，什么时候最“死气沉沉”？" },
]

export function DayModeCheckin() {
  const { addDayLog } = useProtocolStore()
  const [answer, setAnswer] = useState("")
  const [mood, setMood] = useState<'alive' | 'dead' | 'neutral' | null>(null)
  const [currentQuestion, setCurrentQuestion] = useState(QUESTIONS[0])

  useEffect(() => {
    // Simple logic to find the next relevant question based on current time
    const now = new Date()
    const currentHour = now.getHours()
    
    // Find the question that is closest to now but hasn't passed too long ago
    // For simplicity in this MVP, we just pick based on hour ranges
    if (currentHour < 12) setCurrentQuestion(QUESTIONS[0])
    else if (currentHour < 14) setCurrentQuestion(QUESTIONS[1])
    else if (currentHour < 16) setCurrentQuestion(QUESTIONS[2])
    else if (currentHour < 18) setCurrentQuestion(QUESTIONS[3])
    else if (currentHour < 20) setCurrentQuestion(QUESTIONS[4])
    else setCurrentQuestion(QUESTIONS[5])
  }, [])

  const handleSubmit = () => {
    if (!answer || !mood) return

    addDayLog({
      question: currentQuestion.text,
      answer,
      mood
    })

    setAnswer("")
    setMood(null)
    alert("打卡记录成功！")
  }

  return (
    <Card className="w-full border-primary/20 bg-primary/5">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>白天模式打卡</span>
          <span className="text-xs font-normal text-muted-foreground px-2 py-1 bg-background rounded border">
            {currentQuestion.time} 提示
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label className="text-lg font-medium leading-relaxed">
            {currentQuestion.text}
          </Label>
          <Textarea 
            placeholder="诚实地回答..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />
        </div>
        
        <div className="space-y-2">
          <Label>当前状态</Label>
          <div className="flex gap-2">
            <Button 
              variant={mood === 'alive' ? "default" : "outline"}
              className="flex-1 gap-2"
              onClick={() => setMood('alive')}
            >
              <Activity className="h-4 w-4" /> 活力
            </Button>
            <Button 
              variant={mood === 'neutral' ? "default" : "outline"}
              className="flex-1 gap-2"
              onClick={() => setMood('neutral')}
            >
              <Minus className="h-4 w-4" /> 平淡
            </Button>
            <Button 
              variant={mood === 'dead' ? "default" : "outline"}
              className="flex-1 gap-2"
              onClick={() => setMood('dead')}
            >
              <Skull className="h-4 w-4" /> 死气沉沉
            </Button>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button 
          className="w-full" 
          disabled={!answer || !mood}
          onClick={handleSubmit}
        >
          记录打卡
        </Button>
      </CardFooter>
    </Card>
  )
}
