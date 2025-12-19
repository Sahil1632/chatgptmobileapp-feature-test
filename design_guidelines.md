# Design Guidelines: ChatGPT-Style Mobile Chat Application

## Design Approach
**System Selected:** Custom mobile chat system inspired by ChatGPT's interaction patterns with specified brand identity (green accents, orange user messages, dark mode).

**Core Principles:**
- Message-first interface with minimal chrome
- Conversational flow priority
- Immediate input access
- Clear visual distinction between AI and user messages

## Typography Hierarchy

**Primary Font:** Inter or SF Pro (system font fallback)

**Message Text:**
- AI messages: text-base (16px), font-normal, line-height-relaxed
- User messages: text-base (16px), font-normal, line-height-relaxed
- Timestamps: text-xs (12px), font-normal, opacity-60
- Input field: text-base (16px), font-normal

**Headers/UI:**
- App title/model name: text-sm (14px), font-semibold
- Menu items: text-sm (14px), font-medium
- Button labels: text-sm (14px), font-medium

## Layout System

**Spacing Scale:** Tailwind units of 2, 3, 4, 6, 8 for consistency
- Message padding: p-4
- Vertical message spacing: space-y-4
- Screen edge padding: px-4
- Input area padding: p-3

**Layout Structure:**
- Full viewport height (h-screen)
- Fixed header (h-14)
- Scrollable message area (flex-1)
- Fixed input bar at bottom (h-auto, min-h-16)

## Component Library

**Message Bubbles:**
- AI Messages: Left-aligned, max-w-[85%], rounded-2xl, rounded-tl-md, px-4 py-3
- User Messages: Right-aligned, max-w-[80%], rounded-2xl, rounded-tr-md, px-4 py-3
- Code blocks within messages: rounded-lg, p-3, font-mono text-sm
- Markdown formatting: Bold, italic, lists rendered inline

**Header:**
- Fixed top bar with gradient backdrop blur
- Model indicator centered
- Menu/settings icon (left), new chat icon (right)
- Subtle border-b separator

**Input Area:**
- Multi-line textarea with auto-expand (max 5 lines before scroll)
- Send button integrated into input (right side, circular)
- Attachment icon (left side of input)
- Voice input icon (optional, left side)
- Rounded-3xl container with inner shadow
- Disabled state when empty input

**Navigation/Menu:**
- Slide-in drawer from left
- Chat history list with timestamps
- Clear conversations option
- Settings section at bottom
- Semi-transparent overlay backdrop

**Empty State:**
- Centered welcome message
- Suggested prompt cards (2x2 grid on mobile)
- Each card: rounded-xl, p-4, tap target min 48px height

**Loading States:**
- Typing indicator: Three animated dots in AI message bubble position
- Skeleton text for streaming responses
- Pulse animation on send button during processing

**Scrolling Behavior:**
- Auto-scroll to bottom on new messages
- Smooth scroll animation
- "Scroll to bottom" FAB appears when scrolled up (bottom-right, above input)

**Accessibility:**
- Touch targets minimum 44px
- Clear focus states on all interactive elements
- Screen reader labels for icon buttons
- High contrast between text and backgrounds

## Spacing & Rhythm

**Vertical Rhythm:**
- Header: pb-0 (seamless with message area)
- Message grouping: space-y-4 between different speakers
- Same-speaker consecutive messages: space-y-2
- Input area: pt-2 pb-safe-area-inset-bottom

**Horizontal Margins:**
- Screen edges: px-4
- Message bubbles: Start from edge + px-4 to max-width constraint
- Input container: mx-4

## Interactive Elements

**Buttons:**
- Primary (Send): Circular, w-10 h-10, icon-only
- Secondary (Suggestions): Full-width cards, rounded-xl
- Icon buttons (Header): w-10 h-10, tap target
- All buttons: Active scale-95 transform, opacity-90 feedback

**Gestures:**
- Tap message for copy/share menu
- Long-press for message actions
- Swipe down to reveal conversation header (if collapsed)
- Pull-to-refresh on conversation list

## Animations

**Minimal Motion:**
- Message entry: Fade + slight slide up (150ms)
- Typing indicator: Subtle pulse on dots
- Send button: Scale feedback on tap
- Menu drawer: Slide transition (250ms)
- No parallax, no complex scroll effects

## Mobile Optimization

**Safe Areas:**
- Respect notch/dynamic island
- Bottom padding for home indicator
- Keyboard handling: Input sticks above keyboard

**Performance:**
- Virtualized scrolling for long conversations
- Lazy load message history
- Optimize re-renders during typing

**Responsive Breakpoints:**
- Mobile-first: 375px baseline
- Tablet consideration: max-w-2xl centered container at 768px+

---

**Key Distinction:** Orange user bubbles create strong visual separation from green-accented AI responses. Input area features prominent green send button as primary action. Dark mode reduces eye strain for extended reading while green accents provide brand cohesion and wayfinding for interactive elements.