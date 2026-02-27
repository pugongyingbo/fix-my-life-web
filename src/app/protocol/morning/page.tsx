"use client"

import { useState, useEffect } from "react"
import { useProtocolStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { ChevronRight, ChevronLeft, Save, Home } from "lucide-react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ModeToggle } from "@/components/mode-toggle"

export default function MorningProtocolPage() {
  const router = useRouter()
  const store = useProtocolStore()
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch for persisted store
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="p-8">正在加载协议...</div>
  }

  const { currentStep, setStep, painPoints, setPainPoint, antiVision, setAntiVision, vision, setVision, identity, setIdentity } = store

  const steps = [
    { title: "介绍", description: "我们为什么在这里" },
    { title: "痛苦点挖掘", description: "揭示隐藏的不满" },
    { title: "反愿景：地狱", description: "如果你不改变会发生什么？" },
    { title: "反愿景：轨迹", description: "未来的你会是什么样？" },
    { title: "愿景：天堂", description: "你想成为谁？" },
    { title: "愿景：策略", description: "如何实现你的愿景？" },
    { title: "身份重塑", description: "定义你的新自我" },
    { title: "身份障碍", description: "是什么阻碍了你？" },
    { title: "今日行动", description: "将愿景转化为行动" },
  ]

  const nextStep = () => {
    if (currentStep < steps.length - 1) setStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 0) setStep(currentStep - 1)
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-medium">欢迎来到早晨协议</h3>
            <p className="text-muted-foreground">
              这15-30分钟的会议旨在打破你的潜意识模式。
              我们将挖掘你隐藏的痛苦，可视化你想避免的未来，
              并阐明你想建立的未来。
            </p>
            <p className="text-muted-foreground">
              <strong>规则：</strong> 诚实。直接。不要过滤你的想法。
            </p>
          </div>
        )
      case 1:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="dissatisfaction">你一直在容忍的“沉闷而持续的不满”是什么？不是那种深刻的痛苦，而是你学会去容忍的。（如果你不憎恨它，你就会容忍它）</Label>
              <Textarea 
                id="dissatisfaction" 
                placeholder="例如：像僵尸一样行尸走肉..."
                value={painPoints.hiddenDissatisfaction}
                onChange={(e) => setPainPoint('hiddenDissatisfaction', e.target.value)}
                className="min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="complaints">你反复抱怨但从未真正改变的是什么？写下过去一年你最常抱怨的三件事。</Label>
              <Textarea 
                id="complaints" 
                placeholder="例如：工作没有意义，我的健康在恶化..."
                value={painPoints.topComplaints}
                onChange={(e) => setPainPoint('topComplaints', e.target.value)}
                className="min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="observed">对于每一个抱怨：如果有人观察你的行为（而非你的言辞），他们会得出结论说你“真正想要”的是什么？</Label>
              <Textarea 
                id="observed" 
                placeholder="例如：你花了3个小时刷抖音，所以你肯定想要分心..."
                value={painPoints.observedDesires}
                onChange={(e) => setPainPoint('observedDesires', e.target.value)}
                className="min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unbearable">关于你目前的生活，有什么真相是你无法忍受向你深深尊敬的人承认的？</Label>
              <Textarea 
                id="unbearable" 
                placeholder="例如：我在浪费我的天赋..."
                value={painPoints.unbearableTruth}
                onChange={(e) => setPainPoint('unbearableTruth', e.target.value)}
                className="min-h-[100px]"
              />
            </div>
          </div>
        )
      case 2:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>反愿景：如果接下来的五年完全没有变化，描述一个普通的周二。</Label>
              <p className="text-sm text-muted-foreground mb-2">
                你在哪里醒来？你的身体感觉如何？你的第一个想法是什么？
                你和谁在一起？你在上午9点到下午6点之间做什么？你在晚上10点感觉如何？
              </p>
              <Textarea 
                placeholder="描述你的地狱..."
                value={antiVision.averageTuesday}
                onChange={(e) => setAntiVision({ averageTuesday: e.target.value })}
                className="min-h-[150px]"
              />
            </div>
            <div className="space-y-2">
              <Label>现在想象十年后。你错过了什么？</Label>
              <p className="text-sm text-muted-foreground mb-2">
                什么机会关闭了？谁放弃了你？当你不在房间时，人们怎么说你？
              </p>
              <Textarea 
                placeholder="描述十年后的遗憾..."
                value={antiVision.tenYearsLater}
                onChange={(e) => setAntiVision({ tenYearsLater: e.target.value })}
                className="min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label>你走到了生命的尽头。你过了安全的一生。你从未打破模式。</Label>
              <p className="text-sm text-muted-foreground mb-2">
                代价是什么？你从未让自己去感受、尝试或成为什么？
              </p>
              <Textarea 
                placeholder="描述临终的遗憾..."
                value={antiVision.endOfLifeRegrets}
                onChange={(e) => setAntiVision({ endOfLifeRegrets: e.target.value })}
                className="min-h-[100px]"
              />
            </div>
          </div>
        )
      case 3:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>谁已经在过你刚才描述的那个未来（反愿景）了？</Label>
              <p className="text-sm text-muted-foreground mb-2">
                某人在同样的轨迹上领先了五、十、二十年？当你想到变成他们时，你有什么感觉？
              </p>
              <Textarea 
                placeholder="描述那个人的生活..."
                value={antiVision.description}
                onChange={(e) => setAntiVision({ description: e.target.value })}
                className="min-h-[100px]"
              />
            </div>
            <div className="space-y-2">
              <Label>厌恶程度 (1-10)</Label>
              <div className="flex items-center gap-4">
                <Input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={antiVision.disgustLevel}
                  onChange={(e) => setAntiVision({ disgustLevel: parseInt(e.target.value) })}
                  className="w-full"
                />
                <span className="font-bold w-8 text-center">{antiVision.disgustLevel}</span>
              </div>
            </div>
            <div className="space-y-2">
              <Label>写下一句话，概括你拒绝让你的生活变成什么样。</Label>
              <p className="text-sm text-muted-foreground mb-2">
                这是你被压缩的反愿景。当你读到它时，它应该让你有所感触。
              </p>
              <Textarea 
                placeholder="我拒绝成为..."
                value={identity.antiVisionCompressed}
                onChange={(e) => setIdentity({ antiVisionCompressed: e.target.value })}
                className="min-h-[60px]"
              />
            </div>
          </div>
        )
      case 4:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>写下一句话，概括你正在构建的未来，知道它会演变。</Label>
              <p className="text-sm text-muted-foreground mb-2">
                这是你的愿景 MVP（最小可行性产品）。
              </p>
              <Textarea 
                placeholder="我正在构建..."
                value={vision.visionMVP}
                onChange={(e) => setVision({ visionMVP: e.target.value })}
                className="min-h-[60px]"
              />
            </div>
            <div className="space-y-2">
              <Label>最小可行愿景（3年后）</Label>
              <p className="text-sm text-muted-foreground mb-2">
                想象3年后一个随机的周二。你成功了。
                你在哪里？你在做什么？你和谁在一起？
                你把自己看作什么样的人？
              </p>
              <Textarea 
                placeholder="描述你的天堂..."
                value={vision.description}
                onChange={(e) => setVision({ description: e.target.value })}
                className="min-h-[150px]"
              />
            </div>
            <div className="space-y-2">
              <Label>渴望程度 (1-10)</Label>
              <div className="flex items-center gap-4">
                <Input 
                  type="range" 
                  min="1" 
                  max="10" 
                  value={vision.desireLevel}
                  onChange={(e) => setVision({ desireLevel: parseInt(e.target.value) })}
                  className="w-full"
                />
                <span className="font-bold w-8 text-center">{vision.desireLevel}</span>
              </div>
            </div>
          </div>
        )
      case 5:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>一年视角：为了让你知道你已经打破了旧模式，一年内必须发生什么真实的事情？</Label>
              <p className="text-sm text-muted-foreground mb-2">
                一件具体的事情。
              </p>
              <Textarea 
                placeholder="一年后..."
                value={vision.oneYearLens}
                onChange={(e) => setVision({ oneYearLens: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label>一个月视角：为了让一年目标保持可能，一个月内必须发生什么真实的事情？</Label>
              <Textarea 
                placeholder="一个月后..."
                value={vision.oneMonthLens}
                onChange={(e) => setVision({ oneMonthLens: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label>每日视角：你明天可以时间分块（Timeblock）哪2-3个行动，是你正在成为的那个人会去做的？</Label>
              <Textarea 
                placeholder="明天的行动..."
                value={vision.dailyLens}
                onChange={(e) => setVision({ dailyLens: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
          </div>
        )
      case 6:
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-medium">定义你的身份</h3>
            <p className="text-muted-foreground">
              基于你的反愿景和愿景，定义你拒绝成为谁，以及你正在成为谁。
            </p>
            
            <div className="space-y-4 border p-4 rounded-md bg-destructive/10">
              <Label htmlFor="refused">我拒绝成为...</Label>
              <Input 
                id="refused"
                placeholder="例如：一个浑浑噩噩的社畜"
                value={identity.refusedIdentity}
                onChange={(e) => setIdentity({ refusedIdentity: e.target.value })}
              />
            </div>

            <div className="space-y-4 border p-4 rounded-md bg-green-500/10">
              <Label htmlFor="desired">我正在成为...</Label>
              <Input 
                id="desired"
                placeholder="例如：一个创造价值的人"
                value={identity.desiredIdentity}
                onChange={(e) => setIdentity({ desiredIdentity: e.target.value })}
              />
            </div>
          </div>
        )
      case 7:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>为了真正改变，你必须放弃什么身份？（“我是那种...的人”）</Label>
              <p className="text-sm text-muted-foreground mb-2">
                不再做那个人，你在社交上会有什么代价？
              </p>
              <Textarea 
                placeholder="我必须放弃..."
                value={identity.identityToGiveUp}
                onChange={(e) => setIdentity({ identityToGiveUp: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label>你没有改变的最尴尬的原因是什么？</Label>
              <p className="text-sm text-muted-foreground mb-2">
                那个让你听起来软弱、害怕或懒惰，而不是理性的原因？
              </p>
              <Textarea 
                placeholder="尴尬的原因..."
                value={identity.embarrassingReason}
                onChange={(e) => setIdentity({ embarrassingReason: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label>如果你目前的行为是一种自我保护，你到底在保护什么？</Label>
              <p className="text-sm text-muted-foreground mb-2">
                这种保护让你付出了什么代价？
              </p>
              <Textarea 
                placeholder="我在保护..."
                value={identity.protectionMechanism}
                onChange={(e) => setIdentity({ protectionMechanism: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
          </div>
        )
      case 8:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <Label>今天之后，关于你为什么一直被困住，什么感觉最真实？</Label>
              <Textarea 
                placeholder="最真实的感觉..."
                value={identity.stuckReason}
                onChange={(e) => setIdentity({ stuckReason: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
            <div className="space-y-2">
              <Label>真正的敌人是什么？清楚地命名它。</Label>
              <p className="text-sm text-muted-foreground mb-2">
                不是环境。不是其他人。而是一直在主导局面的内部模式或信念。
              </p>
              <Textarea 
                placeholder="真正的敌人是..."
                value={identity.actualEnemy}
                onChange={(e) => setIdentity({ actualEnemy: e.target.value })}
                className="min-h-[80px]"
              />
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="container max-w-2xl mx-auto py-12 min-h-screen flex flex-col justify-center relative">
      <div className="absolute top-4 left-0">
        <Link href="/">
          <Button variant="ghost" size="sm">
            <Home className="mr-2 h-4 w-4" />
            返回首页
          </Button>
        </Link>
      </div>
      <div className="absolute top-4 right-0">
        <ModeToggle />
      </div>
      <div className="mb-8">
        <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
          <span>步骤 {currentStep + 1} / {steps.length}</span>
          <span>{Math.round(((currentStep + 1) / steps.length) * 100)}%</span>
        </div>
        <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-out"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <Card className="w-full">
        <CardHeader>
          <CardTitle>{steps[currentStep].title}</CardTitle>
          <CardDescription>{steps[currentStep].description}</CardDescription>
        </CardHeader>
        <CardContent className="min-h-[400px] overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {renderStepContent()}
            </motion.div>
          </AnimatePresence>
        </CardContent>
        <CardFooter className="flex justify-between">
          <Button 
            variant="outline" 
            onClick={prevStep} 
            disabled={currentStep === 0}
          >
            <ChevronLeft className="mr-2 h-4 w-4" /> 上一步
          </Button>
          
          {currentStep === steps.length - 1 ? (
            <Button onClick={() => router.push("/dashboard")}>
              完成 <Save className="ml-2 h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={nextStep}>
              下一步 <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          )}
        </CardFooter>
      </Card>
    </div>
  )
}
