import React, { useState, useMemo, useCallback, useRef } from "react";
import ReactDOM from "react-dom/client";
import {
  MODES,
  modeMeta,
  questionsByMode,
  PROFESSIONAL_CATEGORY_BADGE,
  FRIENDSHIP_CATEGORY_BADGE,
  DATING_CATEGORY_BADGE,
} from "./questions";

const MODES_WITH_ORDERED_DECK = [
  MODES.PROFESSIONAL,
  MODES.FRIENDSHIP,
  MODES.DATING,
];

function modeUsesOrderedDeck(modeId) {
  return MODES_WITH_ORDERED_DECK.includes(modeId);
}

/** Typography — SEATED design system */
const FONT_DISPLAY =
  '"Cormorant Garamond", "Times New Roman", Georgia, serif';
const FONT_LABEL = '"Jost", system-ui, -apple-system, sans-serif';
const FONT_BODY = '"EB Garamond", Georgia, "Times New Roman", serif';

const appStyles = {
  root: {
    minHeight: "100vh",
    maxWidth: "480px",
    margin: "0 auto",
    padding: "16px 16px 24px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    color: "var(--cream)",
  },
};

function OnboardingDots({ total, index }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 6,
        marginTop: 18,
      }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 6,
            height: 6,
            borderRadius: "999px",
            backgroundColor:
              i === index ? "var(--gold)" : "var(--muted)",
            opacity: i === index ? 1 : 0.75,
          }}
        />
      ))}
    </div>
  );
}

function OnboardingScreen({ onComplete }) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(null);
  const startXRef = useRef(null);

  const cards = useMemo(
    () => [
      {
        type: "title",
      },
      {
        heading: "Ursula has moved to five cities.",
        body: [
          "Each time, she arrived knowing almost no one.",
          "Each time, she had to build her world from scratch.",
          "Washington. New York. San Francisco. The pattern was always the same — brilliant people, packed rooms, and somehow, nobody actually talking.",
        ],
      },
      {
        heading: "She noticed something.",
        body: [
          "The best conversations never happened by accident.",
          "They happened when someone was brave enough to ask a real question first.",
          "Not 'what do you do?'",
          "Something that actually meant something.",
        ],
      },
      {
        heading: "She's been in the rooms.",
        body: [
          "The halls of Congress. The floors of deep tech startups. Dinner parties on the Alexandria waterfront. Members-only mixers. City after city.",
          "The fascinating people were everywhere.",
          "The sparks just needed somewhere to land.",
        ],
      },
      {
        heading: "Community isn't found.",
        body: [
          "It's lit.",
          "All it takes is one good question at the right moment — and suddenly a stranger becomes a collaborator, a date becomes a partner, an acquaintance becomes a friend you'd call at midnight.",
          "The Table was built to be that spark.",
        ],
      },
      {
        heading: "This is your seat.",
        body: [
          "Whether you're networking, dating, or deepening a friendship you've neglected —",
          "The Table has a place for you.",
          "Pull up a chair.",
        ],
        isFinal: true,
      },
    ],
    []
  );

  const total = cards.length;
  const current = cards[index];

  const goNext = useCallback(() => {
    if (index >= total - 1) {
      onComplete();
    } else {
      setDirection("left");
      setIndex((prev) => Math.min(prev + 1, total - 1));
    }
  }, [index, onComplete, total]);

  const goPrev = useCallback(() => {
    if (index === 0) return;
    setDirection("right");
    setIndex((prev) => Math.max(prev - 1, 0));
  }, [index]);

  const handlePointerDown = useCallback((e) => {
    startXRef.current = e.clientX ?? e.touches?.[0]?.clientX ?? null;
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (startXRef.current == null) return;
    const currentX = e.clientX ?? e.touches?.[0]?.clientX ?? null;
    if (currentX == null) return;
    const dx = currentX - startXRef.current;
    if (Math.abs(dx) > 8) {
      e.preventDefault();
    }
  }, []);

  const handlePointerUp = useCallback(
    (e) => {
      if (startXRef.current == null) return;
      const endX = e.clientX ?? e.changedTouches?.[0]?.clientX ?? null;
      if (endX == null) return;
      const dx = endX - startXRef.current;
      const threshold = 60;
      if (dx > threshold) {
        goPrev();
      } else if (dx < -threshold) {
        goNext();
      }
      startXRef.current = null;
    },
    [goNext, goPrev]
  );

  const slideClass =
    direction === "left"
      ? "card-slide-left"
      : direction === "right"
      ? "card-slide-right"
      : "";

  const handleCardClick = useCallback(() => {
    goNext();
  }, [goNext]);

  const handleSkip = useCallback(() => {
    onComplete();
  }, [onComplete]);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        paddingTop: 16,
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          padding: "4px 4px 0",
        }}
      >
        <button
          type="button"
          onClick={handleSkip}
          style={{
            background: "transparent",
            border: "none",
            color: "var(--muted)",
            fontFamily: FONT_LABEL,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          Skip
        </button>
      </div>

      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
        onClick={handleCardClick}
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {current.type === "title" ? (
          <div
            className={slideClass}
            style={{
              textAlign: "center",
              padding: "32px 16px 24px",
            }}
          >
            <div
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 32,
                fontWeight: 400,
                letterSpacing: "0.25em",
                textTransform: "uppercase",
                color: "var(--cream)",
                marginBottom: 16,
              }}
            >
              The Table
            </div>
            <div
              style={{
                fontFamily: FONT_BODY,
                fontSize: 18,
                color: "var(--muted)",
                lineHeight: 1.7,
                whiteSpace: "pre-line",
              }}
            >
              {"Questions worth asking.\nConnections worth keeping."}
            </div>
            <div
              style={{
                marginTop: 40,
                fontFamily: FONT_LABEL,
                fontSize: 11,
                fontWeight: 500,
                letterSpacing: "0.4em",
                textTransform: "uppercase",
                color: "var(--muted)",
              }}
            >
              Tap to continue
            </div>
          </div>
        ) : (
          <div
            className={slideClass}
            style={{
              position: "relative",
              width: "100%",
              maxWidth: 360,
              maxHeight: 540,
              minHeight: 360,
              backgroundColor: "var(--surface-raised)",
              borderRadius: 10,
              boxShadow: "0 26px 50px rgba(0,0,0,0.65)",
              border: "1px solid rgba(0,0,0,0.85)",
              padding: "24px 22px 26px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 10,
                borderRadius: 8,
                border: "1px solid rgba(201,168,76,0.55)",
              }}
            />
            {["topLeft", "topRight", "bottomLeft", "bottomRight"].map((pos) => {
              const base = {
                position: "absolute",
                width: 20,
                height: 20,
                borderColor: "rgba(201,168,76,0.8)",
              };
              const corners = {
                topLeft: {
                  top: 6,
                  left: 6,
                  borderTopWidth: 1,
                  borderLeftWidth: 1,
                },
                topRight: {
                  top: 6,
                  right: 6,
                  borderTopWidth: 1,
                  borderRightWidth: 1,
                },
                bottomLeft: {
                  bottom: 6,
                  left: 6,
                  borderBottomWidth: 1,
                  borderLeftWidth: 1,
                },
                bottomRight: {
                  bottom: 6,
                  right: 6,
                  borderBottomWidth: 1,
                  borderRightWidth: 1,
                },
              };
              return <div key={pos} style={{ ...base, ...corners[pos] }} />;
            })}

            <div
              style={{
                position: "relative",
                zIndex: 1,
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: 32,
                  fontWeight: 400,
                  color: "var(--cream)",
                  marginBottom: 16,
                  lineHeight: 1.25,
                }}
              >
                {current.heading}
              </div>

              <div
                style={{
                  flex: 1,
                  fontFamily: FONT_BODY,
                  fontSize: 18,
                  color: "var(--muted)",
                  lineHeight: 1.7,
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                }}
              >
                {current.heading === "Community isn't found."
                  ? current.body.map((paragraph, i) => {
                      if (paragraph === "It's lit.") {
                        return (
                          <div
                            key={i}
                            style={{
                              fontFamily: FONT_DISPLAY,
                              fontStyle: "italic",
                              fontSize: 28,
                              fontWeight: 400,
                              color: "var(--cream)",
                              marginTop: 8,
                              marginBottom: 8,
                              lineHeight: 1.35,
                            }}
                          >
                            It&apos;s lit.
                          </div>
                        );
                      }
                      return (
                        <p key={i} style={{ margin: 0 }}>
                          {paragraph}
                        </p>
                      );
                    })
                  : current.body.map((paragraph, i) => (
                      <p key={i} style={{ margin: 0 }}>
                        {paragraph}
                      </p>
                    ))}
              </div>

              <div
                style={{
                  marginTop: 18,
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  alignItems: "stretch",
                }}
              >
                {current.isFinal && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onComplete();
                    }}
                    style={{
                      width: "100%",
                      padding: "16px 48px",
                      borderRadius: 0,
                      border: "none",
                      background: "var(--gold)",
                      color: "var(--bg)",
                      fontFamily: FONT_LABEL,
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: "0.4em",
                      textTransform: "uppercase",
                      cursor: "pointer",
                    }}
                  >
                    Choose your mode →
                  </button>
                )}
                <div
                  style={{
                    fontFamily: FONT_LABEL,
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.4em",
                    textTransform: "uppercase",
                    color: "var(--muted)",
                    textAlign: "center",
                  }}
                >
                  Tap to continue
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <OnboardingDots total={total} index={index} />
    </div>
  );
}

function OrnateRule() {
  return (
    <div
      style={{
        margin: "16px auto 24px",
        height: 1,
        width: "64%",
        position: "relative",
        background:
          "linear-gradient(to right, transparent, var(--gold), transparent)",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -4,
          left: "50%",
          transform: "translateX(-50%)",
          width: 40,
          height: 8,
          borderTop: "1px solid var(--gold)",
          borderBottom: "1px solid var(--gold)",
          borderRadius: 999,
        }}
      />
    </div>
  );
}

function ModeCard({ modeId, onSelect }) {
  const meta = modeMeta[modeId];

  return (
    <button
      onClick={() => onSelect(modeId)}
      style={{
        all: "unset",
        display: "block",
        cursor: "pointer",
        width: "100%",
        maxWidth: 280,
        margin: "0 auto 16px",
      }}
    >
      <div
        style={{
          position: "relative",
          borderRadius: 10,
          padding: "18px 18px 20px",
          backgroundColor: `var(${meta.colorVar})`,
          boxShadow: "0 22px 40px rgba(0,0,0,0.55)",
          border: "1px solid rgba(0,0,0,0.8)",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 8,
            borderRadius: 8,
            border: "1px solid rgba(201,168,76,0.45)",
          }}
        />
        {/* Corner ticks */}
        {["topLeft", "topRight", "bottomLeft", "bottomRight"].map((pos) => {
          const base = {
            position: "absolute",
            width: 16,
            height: 16,
            borderColor: "rgba(201,168,76,0.75)",
          };
          const corners = {
            topLeft: {
              top: 6,
              left: 6,
              borderTopWidth: 1,
              borderLeftWidth: 1,
            },
            topRight: {
              top: 6,
              right: 6,
              borderTopWidth: 1,
              borderRightWidth: 1,
            },
            bottomLeft: {
              bottom: 6,
              left: 6,
              borderBottomWidth: 1,
              borderLeftWidth: 1,
            },
            bottomRight: {
              bottom: 6,
              right: 6,
              borderBottomWidth: 1,
              borderRightWidth: 1,
            },
          };
          return <div key={pos} style={{ ...base, ...corners[pos] }} />;
        })}

        <div style={{ position: "relative", zIndex: 1 }}>
          <div
            style={{
              fontFamily: FONT_LABEL,
              fontSize: 10,
              fontWeight: 500,
              letterSpacing: "0.5em",
              textTransform: "uppercase",
              color: "var(--muted)",
              marginBottom: 6,
            }}
          >
            MODE
          </div>
          <div
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 28,
              fontWeight: 400,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "var(--cream)",
              marginBottom: 10,
            }}
          >
            {meta.label}
          </div>
          <div
            style={{
              fontFamily: FONT_BODY,
              fontSize: 14,
              fontStyle: "italic",
              lineHeight: 1.5,
              color:
                modeId === MODES.DATING ? "var(--gold)" : "var(--muted)",
            }}
          >
            {meta.tagline}
          </div>
        </div>
      </div>
    </button>
  );
}

function LandingScreen({ onSelectMode }) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        flex: 1,
        paddingTop: 24,
      }}
    >
      <div style={{ textAlign: "center", padding: "12px 8px 0" }}>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontWeight: 400,
            letterSpacing: "0.25em",
            fontSize: 36,
            textTransform: "uppercase",
            color: "var(--cream)",
          }}
        >
          SEATED
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: FONT_LABEL,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.5em",
            textTransform: "uppercase",
            color: "var(--muted)",
          }}
        >
          Questions worth asking.
        </div>
        <OrnateRule />
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <ModeCard modeId={MODES.PROFESSIONAL} onSelect={onSelectMode} />
        <ModeCard modeId={MODES.FRIENDSHIP} onSelect={onSelectMode} />
        <ModeCard modeId={MODES.DATING} onSelect={onSelectMode} />
      </div>

      <div
        style={{
          textAlign: "center",
          marginTop: 12,
          fontFamily: FONT_BODY,
          fontSize: 14,
          fontStyle: "italic",
          color: "var(--muted)",
          lineHeight: 1.5,
        }}
      >
        Designed for offline, eye-contact-required conversation.
      </div>
    </div>
  );
}

function ProgressDots({ total, index }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: 6,
        marginTop: 10,
      }}
    >
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: 6,
            height: 6,
            borderRadius: "999px",
            border: `1px solid ${
              i === index ? "var(--gold)" : "var(--muted)"
            }`,
            backgroundColor:
              i === index ? "var(--gold)" : "transparent",
            opacity: i === index ? 1 : 0.55,
          }}
        />
      ))}
    </div>
  );
}

function GameCard({
  modeId,
  question,
  index,
  total,
  onPrev,
  onNext,
  onBack,
  direction,
  onShuffle,
  canShuffle,
}) {
  const meta = modeMeta[modeId];
  const containerRef = useRef(null);
  const startXRef = useRef(null);

  const handlePointerDown = useCallback((e) => {
    startXRef.current = e.clientX ?? e.touches?.[0]?.clientX ?? null;
  }, []);

  const handlePointerMove = useCallback((e) => {
    if (startXRef.current == null) return;
    // prevent scroll on horizontal swipe
    const currentX = e.clientX ?? e.touches?.[0]?.clientX ?? null;
    if (currentX == null) return;
    const dx = currentX - startXRef.current;
    if (Math.abs(dx) > 8) {
      e.preventDefault();
    }
  }, []);

  const handlePointerUp = useCallback(
    (e) => {
      if (startXRef.current == null) return;
      const endX = e.clientX ?? e.changedTouches?.[0]?.clientX ?? null;
      if (endX == null) return;
      const dx = endX - startXRef.current;
      const threshold = 60;
      if (dx > threshold) {
        onPrev?.();
      } else if (dx < -threshold) {
        onNext?.();
      }
      startXRef.current = null;
    },
    [onNext, onPrev]
  );

  const slideClass =
    direction === "left"
      ? "card-slide-left"
      : direction === "right"
      ? "card-slide-right"
      : "";

  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          marginBottom: 12,
          gap: 8,
        }}
      >
        <button
          onClick={onBack}
          aria-label="Back to mode select"
          style={{
            background: "transparent",
            border: "none",
            color: "var(--cream)",
            padding: 4,
            cursor: "pointer",
            fontSize: 20,
            lineHeight: 1,
          }}
        >
          ←
        </button>
        <div
          style={{
            fontFamily: FONT_DISPLAY,
            fontSize: 18,
            fontWeight: 400,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            color: "var(--gold)",
          }}
        >
          {modeMeta[modeId].label}
        </div>
      </div>

      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onTouchStart={handlePointerDown}
        onTouchMove={handlePointerMove}
        onTouchEnd={handlePointerUp}
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          className={slideClass}
          style={{
            position: "relative",
            width: "100%",
            maxWidth: 340,
            height: "72vh",
            maxHeight: 520,
            minHeight: 360,
            backgroundColor: `var(${meta.colorVar})`,
            borderRadius: 10,
            boxShadow: "0 26px 50px rgba(0,0,0,0.65)",
            border: "1px solid rgba(0,0,0,0.85)",
            padding: "22px 22px 26px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 10,
              borderRadius: 8,
              border: "1px solid rgba(201,168,76,0.55)",
            }}
          />

          {/* Corner ticks */}
          {["topLeft", "topRight", "bottomLeft", "bottomRight"].map((pos) => {
            const base = {
              position: "absolute",
              width: 20,
              height: 20,
              borderColor: "rgba(201,168,76,0.8)",
            };
            const corners = {
              topLeft: {
                top: 6,
                left: 6,
                borderTopWidth: 1,
                borderLeftWidth: 1,
              },
              topRight: {
                top: 6,
                right: 6,
                borderTopWidth: 1,
                borderRightWidth: 1,
              },
              bottomLeft: {
                bottom: 6,
                left: 6,
                borderBottomWidth: 1,
                borderLeftWidth: 1,
              },
              bottomRight: {
                bottom: 6,
                right: 6,
                borderBottomWidth: 1,
                borderRightWidth: 1,
              },
            };
            return <div key={pos} style={{ ...base, ...corners[pos] }} />;
          })}

          <div
            style={{
              position: "relative",
              zIndex: 1,
              display: "flex",
              flexDirection: "column",
              height: "100%",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 8,
                marginBottom: 12,
              }}
            >
              {modeUsesOrderedDeck(modeId) ? (
                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "6px 12px",
                    borderRadius: 999,
                    maxWidth: "72%",
                    ...(modeId === MODES.PROFESSIONAL
                      ? PROFESSIONAL_CATEGORY_BADGE[question.category] ||
                        PROFESSIONAL_CATEGORY_BADGE.FOUNDATION
                      : modeId === MODES.FRIENDSHIP
                        ? FRIENDSHIP_CATEGORY_BADGE[question.category] ||
                          FRIENDSHIP_CATEGORY_BADGE["SHOWING UP"]
                        : DATING_CATEGORY_BADGE[question.category] ||
                          DATING_CATEGORY_BADGE.OPENERS),
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONT_LABEL,
                      fontSize: 10,
                      fontWeight: 500,
                      letterSpacing: "0.5em",
                      textTransform: "uppercase",
                      color: "var(--gold)",
                    }}
                  >
                    {question.category}
                  </span>
                </div>
              ) : (
                <div
                  style={{
                    fontFamily: FONT_LABEL,
                    fontSize: 11,
                    fontWeight: 500,
                    letterSpacing: "0.3em",
                    textTransform: "uppercase",
                    color: "var(--gold)",
                  }}
                >
                  {question.category}
                </div>
              )}
              <div
                style={{
                  fontFamily: FONT_LABEL,
                  fontSize: 11,
                  fontWeight: 400,
                  letterSpacing: "0.3em",
                  textTransform: "uppercase",
                  color: "var(--muted)",
                  flexShrink: 0,
                }}
              >
                {index + 1} / {total}
              </div>
            </div>

            <div
              style={{
                position: "relative",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                minHeight: 0,
              }}
            >
              <div
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <p
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 24,
                    fontWeight: 400,
                    fontStyle: "italic",
                    lineHeight: 1.5,
                    textAlign: "center",
                    margin: 0,
                    color: "var(--cream)",
                  }}
                >
                  {question.text}
                </p>
              </div>

              {modeUsesOrderedDeck(modeId) && canShuffle && (
                <button
                  type="button"
                  aria-label="Shuffle remaining cards"
                  onClick={(e) => {
                    e.stopPropagation();
                    onShuffle?.();
                  }}
                  style={{
                    position: "absolute",
                    right: 0,
                    bottom: 4,
                    background: "rgba(0,0,0,0.25)",
                    border: "1px solid rgba(201,168,76,0.45)",
                    borderRadius: 0,
                    color: "var(--gold)",
                    width: 34,
                    height: 34,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    fontFamily: FONT_LABEL,
                    fontSize: 16,
                    fontWeight: 500,
                    lineHeight: 1,
                    padding: 0,
                  }}
                >
                  ↺
                </button>
              )}
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: 8,
              }}
            >
              <button
                type="button"
                onClick={onPrev}
                disabled={index === 0}
                style={{
                  background: "transparent",
                  border: "none",
                  color:
                    index === 0
                      ? "rgba(122,112,116,0.35)"
                      : "var(--cream)",
                  fontSize: 18,
                  padding: "6px 10px",
                  cursor: index === 0 ? "default" : "pointer",
                }}
              >
                ←
              </button>
              <ProgressDots total={total} index={index} />
              <button
                type="button"
                onClick={onNext}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "var(--cream)",
                  fontSize: 18,
                  padding: "6px 10px",
                  cursor: "pointer",
                }}
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EndScreen({ modeId, onRestart, onSwitchMode }) {
  const meta = modeMeta[modeId];
  return (
    <div
      style={{
        flex: 1,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: "24px 12px",
      }}
    >
      <div
        style={{
          fontFamily: FONT_DISPLAY,
          fontSize: 28,
          fontWeight: 400,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--cream)",
          marginBottom: 12,
        }}
      >
        That&apos;s a wrap.
      </div>
      <div
        style={{
          fontFamily: FONT_BODY,
          fontSize: 16,
          color: "var(--muted)",
          maxWidth: 280,
          marginBottom: 28,
          lineHeight: 1.6,
        }}
      >
        {meta.endLine}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <button
          onClick={onRestart}
          style={{
            padding: "16px 48px",
            borderRadius: 0,
            border: "none",
            background: "var(--gold)",
            color: "var(--bg)",
            fontFamily: FONT_LABEL,
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          Play Again
        </button>
        <button
          onClick={onSwitchMode}
          style={{
            padding: "16px 48px",
            borderRadius: 0,
            border: "1px solid var(--muted)",
            background: "transparent",
            color: "var(--muted)",
            fontFamily: FONT_LABEL,
            fontSize: 11,
            fontWeight: 500,
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            cursor: "pointer",
          }}
        >
          Switch Mode
        </button>
      </div>
    </div>
  );
}

function shuffleArrayInPlace(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function App() {
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [mode, setMode] = useState(null);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(null);
  /** Professional mode only: permutation indices into questionsByMode.professional */
  const [deckOrder, setDeckOrder] = useState(null);

  const baseQuestions = useMemo(
    () => (mode ? questionsByMode[mode] : []),
    [mode]
  );

  const orderedQuestions = useMemo(() => {
    if (!mode || !baseQuestions.length) return [];
    if (!modeUsesOrderedDeck(mode)) return baseQuestions;
    const order =
      deckOrder ?? baseQuestions.map((_, i) => i);
    return order.map((qi) => baseQuestions[qi]);
  }, [mode, baseQuestions, deckOrder]);

  const handleSelectMode = useCallback((modeId) => {
    setMode(modeId);
    setIndex(0);
    setDirection(null);
    if (modeUsesOrderedDeck(modeId)) {
      setDeckOrder(questionsByMode[modeId].map((_, i) => i));
    } else {
      setDeckOrder(null);
    }
  }, []);

  const handleNext = useCallback(() => {
    setDirection("left");
    setIndex((prev) =>
      Math.min(prev + 1, orderedQuestions.length)
    );
  }, [orderedQuestions.length]);

  const handlePrev = useCallback(() => {
    setDirection("right");
    setIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  const handleBackToModes = useCallback(() => {
    setMode(null);
    setIndex(0);
    setDirection(null);
    setDeckOrder(null);
  }, []);

  const handleRestart = useCallback(() => {
    setIndex(0);
    setDirection(null);
    if (modeUsesOrderedDeck(mode)) {
      setDeckOrder(questionsByMode[mode].map((_, i) => i));
    }
  }, [mode]);

  const handleShuffleRemaining = useCallback(() => {
    if (!mode || !modeUsesOrderedDeck(mode)) return;
    setDeckOrder((prev) => {
      const list = questionsByMode[mode];
      const n = list.length;
      const base = prev ?? list.map((_, i) => i);
      if (index >= n - 1) return base;
      const head = base.slice(0, index + 1);
      const tail = base.slice(index + 1);
      return [...head, ...shuffleArrayInPlace(tail)];
    });
    setDirection("left");
  }, [mode, index]);

  const atEnd = mode && index >= orderedQuestions.length;

  const handleOnboardingComplete = useCallback(() => {
    setShowOnboarding(false);
  }, []);

  return (
    <div style={appStyles.root}>
      {showOnboarding && (
        <OnboardingScreen onComplete={handleOnboardingComplete} />
      )}
      {!showOnboarding && !mode && (
        <LandingScreen onSelectMode={handleSelectMode} />
      )}
      {!showOnboarding && mode && !atEnd && (
        <GameCard
          modeId={mode}
          question={orderedQuestions[index]}
          index={index}
          total={orderedQuestions.length}
          onPrev={handlePrev}
          onNext={handleNext}
          onBack={handleBackToModes}
          direction={direction}
          onShuffle={handleShuffleRemaining}
          canShuffle={
            mode != null &&
            modeUsesOrderedDeck(mode) &&
            index < orderedQuestions.length - 1
          }
        />
      )}
      {!showOnboarding && mode && atEnd && (
        <EndScreen
          modeId={mode}
          onRestart={handleRestart}
          onSwitchMode={handleBackToModes}
        />
      )}
    </div>
  );
}

// lightweight animation styles
const style = document.createElement("style");
style.innerHTML = `
.card-slide-left {
  animation: slide-left 260ms ease-out;
}
.card-slide-right {
  animation: slide-right 260ms ease-out;
}
@keyframes slide-left {
  from { opacity: 0; transform: translateX(18px); }
  to { opacity: 1; transform: translateX(0); }
}
@keyframes slide-right {
  from { opacity: 0; transform: translateX(-18px); }
  to { opacity: 1; transform: translateX(0); }
}
`;
document.head.appendChild(style);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

