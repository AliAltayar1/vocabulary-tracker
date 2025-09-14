"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus, BookOpen } from "lucide-react"

export default function VocabularyForm({ onAddWord }) {
  // Form state management
  const [word, setWord] = useState("")
  const [meaning, setMeaning] = useState("")
  const [example, setExample] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault()

    // Validate form inputs
    if (!word.trim() || !meaning.trim() || !example.trim()) {
      return
    }

    setIsSubmitting(true)

    // Simulate a brief loading state for better UX
    await new Promise((resolve) => setTimeout(resolve, 300))

    // Add the new word
    onAddWord({
      word: word.trim(),
      meaning: meaning.trim(),
      example: example.trim(),
    })

    // Reset form
    setWord("")
    setMeaning("")
    setExample("")
    setIsSubmitting(false)
  }

  return (
    <Card className="w-full shadow-lg">
      <CardHeader className="text-center">
        <CardTitle className="flex items-center justify-center gap-2 text-xl sm:text-2xl text-foreground">
          <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-primary" />
          Add New Word
        </CardTitle>
      </CardHeader>
      <CardContent className="p-4 sm:p-6">
        <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
          {/* Word input */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <label htmlFor="word" className="block text-sm font-medium text-foreground mb-2">
              Word *
            </label>
            <Input
              id="word"
              type="text"
              placeholder="Enter a new word..."
              value={word}
              onChange={(e) => setWord(e.target.value)}
              className="w-full text-base"
              required
            />
          </motion.div>

          {/* Meaning input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <label htmlFor="meaning" className="block text-sm font-medium text-foreground mb-2">
              Meaning *
            </label>
            <Textarea
              id="meaning"
              placeholder="What does this word mean?"
              value={meaning}
              onChange={(e) => setMeaning(e.target.value)}
              className="w-full min-h-[80px] sm:min-h-[100px] resize-none text-base"
              required
            />
          </motion.div>

          {/* Example sentence input */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <label htmlFor="example" className="block text-sm font-medium text-foreground mb-2">
              Example Sentence *
            </label>
            <Textarea
              id="example"
              placeholder="Use the word in a sentence..."
              value={example}
              onChange={(e) => setExample(e.target.value)}
              className="w-full min-h-[80px] sm:min-h-[100px] resize-none text-base"
              required
            />
          </motion.div>

          {/* Submit button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Button
              type="submit"
              disabled={isSubmitting || !word.trim() || !meaning.trim() || !example.trim()}
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 sm:py-4 text-base transition-all duration-200 hover:scale-[1.02] touch-manipulation"
            >
              {isSubmitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Number.POSITIVE_INFINITY, ease: "linear" }}
                  className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full"
                />
              ) : (
                <>
                  <Plus className="h-4 w-4 mr-2" />
                  Add Word to Vocabulary
                </>
              )}
            </Button>
          </motion.div>
        </form>
      </CardContent>
    </Card>
  )
}
