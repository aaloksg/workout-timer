# Timer Sequence Display Update

## Overview
Enhanced the timer display during workouts to show the complete workout sequence with the current timer highlighted, rather than showing only remaining timers.

## Changes Made

### 1. Display All Timers Instead of Just Remaining
**Before:**
- Only showed timers after the current one
- Used `upcomingTimers` computed property
- Title: "Remaining Timers"

**After:**
- Shows all timers in the workout sequence
- Current timer is visually highlighted
- Completed timers show a checkmark (✓)
- Next timer is not yet indicated
- Title: "Workout Sequence"

### 2. Visual Indicators for Each Timer State

#### Current Timer (Running/Active)
- 🔵 Larger chip (size="large")
- 📍 Bold timer name
- ▶️ Play circle icon on the right
- 🔵 Blue background highlight (#1976d2 at 10% opacity)
- 🟦 Blue left border (4px)

#### Completed Timers (Before Current)
- ✓ Checkmark icon on the right
- Normal styling (not highlighted)
- Shows index position < currentTimerIndex

#### Upcoming Timers (After Current)
- No icon on the right
- Normal chip size (size="small")
- Normal styling (not highlighted)
- Shows index position > currentTimerIndex

### 3. Scrollable Container
**Features:**
- Max height: 400px
- Vertical scrolling when content exceeds height
- Smooth scrolling behavior
- Rounded corners and padding

**CSS:**
```css
.timer-list-container {
  max-height: 400px;
  overflow-y: auto;
  border-radius: 4px;
  padding: 8px 0;
}
```

### 4. Auto-Scroll to Current Timer
**Implementation:**
- Watches `currentTimerIndex` for changes
- Automatically scrolls current timer into view
- Smooth animation (behavior: 'smooth')
- Centers timer in viewport (block: 'center')
- Uses `nextTick()` to ensure DOM is updated

**Code:**
```typescript
function scrollToCurrentTimer(): void {
  nextTick(() => {
    if (!timerListContainer.value) return
    const currentElement = timerListContainer.value.querySelector('.current-timer')
    if (currentElement) {
      currentElement.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  })
}

watch(() => currentTimerIndex.value, () => {
  scrollToCurrentTimer()
})
```

## User Experience Flow

### Starting a Workout
1. All timers visible in scrollable list
2. First timer is highlighted (play circle, blue background, bold name)
3. List auto-scrolls to show first timer centered

### During Workout
1. Timer ticks down on main display
2. When timer completes, next timer becomes current
3. List auto-scrolls to show new current timer
4. Current timer gets play circle icon
5. Completed timer shows checkmark

### Visual Example
```
Workout Sequence
┌──────────────────────────────────┐
│ Setup - Warm up          [3 timers before]
│
│ Rest - Breathe           [1 timer before]
│
│ ► Effort - Push-ups ◀    [CURRENT - Blue highlight]
│
│ Rest - Recovery
│
│ Effort - Hold Position
│
│ Effort - Final Effort
└──────────────────────────────────┘
              [scrollable]
```

## Technical Implementation

### Template Changes
```vue
<div ref="timerListContainer" class="timer-list-container">
  <v-list>
    <v-list-item
      v-for="(timer, index) in currentWorkout?.timers"
      :key="timer.id"
      :class="{ 'current-timer': index === currentTimerIndex }"
      class="timer-list-item"
    >
      <!-- Timer display -->
    </v-list-item>
  </v-list>
</div>
```

### Script Changes
- Added `timerListContainer` ref: `ref<HTMLElement>()`
- Added `watch` import from Vue
- Added `scrollToCurrentTimer()` function
- Added watcher on `currentTimerIndex`
- Removed `upcomingTimers` computed property

### Style Changes
- Added `.timer-list-container` with scrolling support
- Added `.timer-list-item` with transitions
- Added `.timer-list-item.current-timer` for highlighting

## Benefits

✅ **Context Awareness** - User can see entire workout structure
✅ **Progress Tracking** - See completed timers with checkmarks
✅ **Auto-Scroll** - Current timer always visible and centered
✅ **Visual Hierarchy** - Current timer is clearly highlighted
✅ **Mobile-Friendly** - Scrollable container works on small screens
✅ **Smooth Transitions** - Animated scroll and CSS transitions
✅ **Responsive** - Works with any number of timers

## Mobile Considerations

- Max height 400px ensures list fits on small screens
- Smooth scrolling is touch-friendly
- Large touch targets for all items
- Play circle icon easily visible
- Checkmark simple and clear

## Performance

- Uses Vue's `nextTick()` to avoid unnecessary DOM queries
- CSS transitions for smooth animations
- Efficient querySelector for finding current timer
- No heavy computations on each update

## Browser Compatibility

- `scrollIntoView()` - Supported in all modern browsers
- CSS transitions - Supported in all modern browsers
- Uses standard Vuetify components

## Files Modified
- `src/components/WorkoutTimer.vue`
  - Template: Updated timer list display
  - Script: Added auto-scroll logic
  - Styles: Added container and highlight styles

## Related Features
- Countdown modal with shrink animation
- Auto-progression when timer completes
- Pause/resume functionality
- Skip to next timer
- Stop workout confirmation

## Testing Recommendations

1. **Display All Timers**
   - Create workout with multiple timers
   - Verify all timers display in sequence
   - Verify current timer is highlighted

2. **Current Timer Highlighting**
   - Verify play circle icon appears on current timer
   - Verify bold styling on current timer name
   - Verify blue background and left border

3. **Completed Timers**
   - Skip to next timer
   - Verify previous timer shows checkmark
   - Verify multiple timers can show checkmarks

4. **Auto-Scroll**
   - Create workout with many timers (>5)
   - Verify list scrolls when timer changes
   - Verify current timer is centered when possible
   - Verify scroll is smooth

5. **Edge Cases**
   - Single timer - no scrolling needed
   - Many timers - scrolling works properly
   - Paused and resumed - highlighting persists
   - Skip timer - scroll updates correctly

## Future Enhancements
- Could add timer number badges (1/10, 2/10, etc.)
- Could add progress bar for overall workout
- Could add swipe to skip on mobile
- Could add timer statistics overlay
