"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Trash2, Calendar, Hash } from "lucide-react";

export default function VocabularyTable({ words, onDeleteWord }) {
  // Format date for display
  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader className="p-4 sm:p-6">
        <CardTitle className="flex items-center gap-2 text-xl sm:text-2xl text-foreground">
          <Hash className="h-5 w-5 sm:h-6 sm:w-6 text-secondary" />
          Your Vocabulary ({words.length} words)
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {words.length === 0 ? (
          // Empty state
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center py-8 sm:py-12 px-4"
          >
            <div className="text-4xl sm:text-6xl mb-4">📖</div>
            <h3 className="text-lg sm:text-xl font-semibold text-foreground mb-2">
              No words yet!
            </h3>
            <p className="text-muted-foreground text-sm sm:text-base">
              Start building your vocabulary by adding your first word above.
            </p>
          </motion.div>
        ) : (
          // Vocabulary table
          <>
            <div className="hidden lg:block overflow-x-hidden">
              <div className="min-w-full">
                {/* Table header */}
                <div className="grid grid-cols-12 gap-4 p-4 bg-muted border-b border-border font-semibold text-sm text-muted-foreground">
                  <div className="col-span-2">Word</div>
                  <div className="col-span-4">Meaning</div>
                  <div className="col-span-4">Example</div>
                  <div className="col-span-1">Date</div>
                  <div className="col-span-1">Action</div>
                </div>

                {/* Table body */}
                <AnimatePresence mode="popLayout">
                  {words.map((word, index) => (
                    <motion.div
                      key={word.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100, scale: 0.9 }}
                      transition={{
                        duration: 0.4,
                        delay: index * 0.1,
                        exit: { duration: 0.3 },
                      }}
                      whileHover={{
                        scale: 1.01,
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-foreground)",
                      }}
                      className="grid grid-cols-12 gap-4 p-4 border-b border-border hover:shadow-md transition-all duration-200 cursor-pointer group"
                    >
                      {/* Word column */}
                      <div className="col-span-2">
                        <span className="font-semibold text-primary group-hover:text-accent-foreground break-all overflow-hidden block">
                          {word.word}
                        </span>
                      </div>

                      {/* Meaning column */}
                      <div className="col-span-4">
                        <p className="text-sm text-foreground group-hover:text-accent-foreground leading-relaxed break-words">
                          {word.meaning}
                        </p>
                      </div>

                      {/* Example column */}
                      <div className="col-span-4">
                        <p className="text-sm text-muted-foreground group-hover:text-accent-foreground/80 italic leading-relaxed break-words">
                          "{word.example}"
                        </p>
                      </div>

                      {/* Date column */}
                      <div className="col-span-1">
                        <div className="flex items-center gap-1 text-xs text-muted-foreground group-hover:text-accent-foreground/80">
                          <Calendar className="h-3 w-3 flex-shrink-0" />
                          <span className="whitespace-break-spaces ">
                            {formatDate(word.createdAt)}
                          </span>
                        </div>
                      </div>

                      {/* Action column */}
                      <div className="col-span-1">
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteWord(word.id);
                          }}
                          className="h-8 w-8 p-0 text-destructive hover:text-destructive-foreground hover:bg-destructive transition-colors duration-200"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </div>

            <div className="lg:hidden">
              <AnimatePresence mode="popLayout">
                {words.map((word, index) => (
                  <motion.div
                    key={word.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -100, scale: 0.9 }}
                    transition={{
                      duration: 0.4,
                      delay: index * 0.1,
                      exit: { duration: 0.3 },
                    }}
                    className="border-b border-border p-4 sm:p-6 hover:bg-accent/50 transition-colors duration-200"
                  >
                    <div className="space-y-3">
                      {/* Word and date header */}
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-primary text-lg break-all flex-1 overflow-hidden">
                          {word.word}
                        </h3>
                        <div className="flex items-center gap-2 flex-shrink-0">
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="h-3 w-3" />
                            <span className="whitespace-nowrap">
                              {formatDate(word.createdAt)}
                            </span>
                          </div>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => onDeleteWord(word.id)}
                            className="h-8 w-8 p-0 text-destructive hover:text-destructive-foreground hover:bg-destructive transition-colors duration-200"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Meaning */}
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">
                          Meaning:
                        </h4>
                        <p className="text-sm text-foreground leading-relaxed break-words">
                          {word.meaning}
                        </p>
                      </div>

                      {/* Example */}
                      <div>
                        <h4 className="text-sm font-medium text-muted-foreground mb-1">
                          Example:
                        </h4>
                        <p className="text-sm text-muted-foreground italic leading-relaxed break-words">
                          "{word.example}"
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}
