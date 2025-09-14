"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import VocabularyForm from "@/components/vocabulary-form"
import VocabularyTable from "@/components/vocabulary-table"

export default function VocabularyTracker() {
  const [words, setWords] = useState([])

  // Load words from localStorage on component mount
  useEffect(() => {
    const savedWords = localStorage.getItem("vocabularyWords")
    if (savedWords) {
      try {
        const parsedWords = JSON.parse(savedWords)
        // Convert date strings back to Date objects
        const wordsWithDates = parsedWords.map((word) => ({
          ...word,
          createdAt: new Date(word.createdAt),
        }))
        setWords(wordsWithDates)
      } catch (error) {
        console.error("Error loading vocabulary words:", error)
        // If there's an error, start with sample data
        setWords(getSampleWords())
      }
    } else {
      // If no saved data, start with sample words
      setWords(getSampleWords())
    }
  }, [])

  // Save words to localStorage whenever words state changes
  useEffect(() => {
    if (words.length > 0) {
      localStorage.setItem("vocabularyWords", JSON.stringify(words))
    }
  }, [words])

  // Sample words for initial load
  const getSampleWords = () => [
    {
      id: "1",
      word: "Serendipity",
      meaning: "The occurrence of events by chance in a happy or beneficial way",
      example: "Finding this perfect coffee shop was pure serendipity.",
      createdAt: new Date("2024-01-15"),
    },
    {
      id: "2",
      word: "Ephemeral",
      meaning: "Lasting for a very short time",
      example: "The beauty of cherry blossoms is ephemeral but unforgettable.",
      createdAt: new Date("2024-01-16"),
    },
  ]

  // Function to add a new word to the vocabulary list
  const addWord = (wordData) => {
    const newWord = {
      ...wordData,
      id: Date.now().toString(),
      createdAt: new Date(),
    }
    setWords((prev) => [newWord, ...prev])
  }

  // Function to delete a word from the vocabulary list
  const deleteWord = (id) => {
    setWords((prev) => prev.filter((word) => word.id !== id))
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header section with animated title */}
      <motion.header
        className="bg-card border-b border-border"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          <motion.h1
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-foreground mb-2"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            📚 Vocabulary Tracker
          </motion.h1>
          <motion.p
            className="text-center text-muted-foreground text-base sm:text-lg max-w-2xl mx-auto text-balance px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Build your personal dictionary by tracking new words, their meanings, and example sentences. Expand your
            vocabulary one word at a time!
          </motion.p>
        </div>
      </motion.header>

      {/* Main content area */}
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        {/* Word input form */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          <VocabularyForm onAddWord={addWord} />
        </motion.section>

        {/* Vocabulary table */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <VocabularyTable words={words} onDeleteWord={deleteWord} />
        </motion.section>
      </main>

      {/* Footer */}
      <motion.footer
        className="bg-card border-t border-border mt-12 sm:mt-16"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1 }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 text-center text-muted-foreground">
          <p className="text-sm sm:text-base">Keep learning, keep growing! 🌱</p>
        </div>
      </motion.footer>
    </div>
  )
}
