import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from 'lucide-react'

type Platform = { x: number; y: number; width: number; height: number }
type Pickup = { x: number; y: number; taken: boolean }
type Bug = { x: number; y: number; hit: boolean }
type GameState = {
  playerX: number
  playerY: number
  velocityY: number
  grounded: boolean
  jumpCount: number
  cameraX: number
  distance: number
  score: number
  lives: number
  platforms: Platform[]
  pickups: Pickup[]
  bugs: Bug[]
  nextSpawn: number
  lastFrame: number
  invulnerable: number
}

const FLOOR_HEIGHT = 52
const PLAYER_WIDTH = 34
const PLAYER_HEIGHT = 42
const GRAVITY = 1500
const JUMP_SPEED = 590

function createGame(): GameState {
  return {
    playerX: 96, playerY: 0, velocityY: 0, grounded: true, jumpCount: 0, cameraX: 0, distance: 0,
    score: 0, lives: 3, platforms: [], pickups: [], bugs: [], nextSpawn: 0, lastFrame: 0, invulnerable: 0,
  }
}

function drawMona(context: CanvasRenderingContext2D, x: number, y: number, frame: number, blink: boolean) {
  const bob = frame % 2 === 0 ? 0 : 2
  context.save()
  context.translate(x, y + bob)
  context.fillStyle = '#10110f'
  context.fillRect(4, 8, 25, 25)
  context.fillRect(1, 14, 7, 14)
  context.fillRect(25, 14, 8, 14)
  context.fillStyle = '#f7f8f3'
  context.fillRect(8, 3, 18, 9)
  context.fillRect(5, 7, 24, 7)
  context.fillStyle = '#10110f'
  context.fillRect(10, 7, 3, 3)
  context.fillRect(21, 7, 3, 3)
  context.fillRect(13, 12, 8, 2)
  if (blink) context.fillRect(12, 8, 2, 1)
  context.fillStyle = '#c7ff00'
  context.fillRect(7, 32, 8, 9)
  context.fillRect(20, 32, 8, 9)
  context.fillStyle = '#10110f'
  context.fillRect(5, 39, 12, 3)
  context.fillRect(19, 39, 12, 3)
  context.restore()
}

function drawScene(context: CanvasRenderingContext2D, state: GameState, width: number, height: number, elapsed: number) {
  const floorY = height - FLOOR_HEIGHT
  context.clearRect(0, 0, width, height)
  context.fillStyle = '#e8ecea'
  context.fillRect(0, 0, width, height)

  const gridSize = 12
  context.beginPath()
  context.strokeStyle = '#d7ddda'
  context.lineWidth = 1
  for (let x = -((state.cameraX % gridSize) + gridSize); x <= width + gridSize; x += gridSize) {
    context.moveTo(Math.round(x) + 0.5, 0)
    context.lineTo(Math.round(x) + 0.5, height)
  }
  for (let y = 0; y <= height; y += gridSize) {
    context.moveTo(0, Math.round(y) + 0.5)
    context.lineTo(width, Math.round(y) + 0.5)
  }
  context.stroke()

  context.fillStyle = '#bcc5c1'
  context.fillRect(0, floorY, width, 2)

  state.platforms.forEach((platform) => {
    const x = platform.x - state.cameraX
    if (x + platform.width < 0 || x > width) return
    context.fillStyle = '#10110f'
    context.fillRect(x, platform.y, platform.width, platform.height)
    context.fillStyle = '#c7ff00'
    context.fillRect(x, platform.y, platform.width, 5)
    context.fillStyle = '#686b63'
    for (let markX = x + 12; markX < x + platform.width; markX += 22) context.fillRect(markX, platform.y + 14, 3, 3)
  })

  state.pickups.forEach((pickup) => {
    if (pickup.taken) return
    const x = pickup.x - state.cameraX
    const pulse = Math.sin(elapsed * 7 + pickup.x) * 2
    context.fillStyle = '#10110f'
    context.fillRect(x - 8, pickup.y - 8 + pulse, 16, 16)
    context.fillStyle = '#c7ff00'
    context.fillRect(x - 4, pickup.y - 6 + pulse, 8, 12)
    context.fillRect(x - 6, pickup.y - 4 + pulse, 12, 8)
  })

  state.bugs.forEach((bug) => {
    if (bug.hit) return
    const x = bug.x - state.cameraX
    context.fillStyle = '#10110f'
    context.fillRect(x - 13, bug.y - 7, 26, 17)
    context.fillRect(x - 9, bug.y - 11, 7, 6)
    context.fillRect(x + 3, bug.y - 11, 7, 6)
    context.fillStyle = '#f7f8f3'
    context.fillRect(x - 7, bug.y - 6, 3, 3)
    context.fillRect(x + 4, bug.y - 6, 3, 3)
    context.fillStyle = '#10110f'
    context.fillRect(x - 10, bug.y + 9, 3, 4)
    context.fillRect(x + 7, bug.y + 9, 3, 4)
  })

  const screenX = state.playerX - state.cameraX
  const flashing = state.invulnerable > 0 && Math.floor(elapsed * 12) % 2 === 0
  if (!flashing) drawMona(context, screenX, state.playerY, Math.floor(elapsed * 9), Math.floor(elapsed * 2) % 7 === 0)
}

export function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const stateRef = useRef<GameState>(createGame())
  const keysRef = useRef(new Set<string>())
  const [phase, setPhase] = useState<'ready' | 'playing' | 'paused' | 'over'>('ready')
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext('2d')
    if (!canvas || !context) return

    let animationFrame = 0
    const resize = () => {
      const bounds = canvas.getBoundingClientRect()
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.round(bounds.width * pixelRatio)
      canvas.height = Math.round(bounds.height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
      drawScene(context, stateRef.current, bounds.width, bounds.height, performance.now() / 1000)
    }
    const observer = new ResizeObserver(resize)
    observer.observe(canvas)
    resize()

    const tick = (timestamp: number) => {
      const bounds = canvas.getBoundingClientRect()
      const state = stateRef.current
      const elapsed = timestamp / 1000
      const delta = state.lastFrame ? Math.min((timestamp - state.lastFrame) / 1000, 0.035) : 0
      state.lastFrame = timestamp

      if (phase === 'playing') {
        const floorY = bounds.height - FLOOR_HEIGHT
        const oldBottom = state.playerY + PLAYER_HEIGHT
        const movingLeft = keysRef.current.has('ArrowLeft') || keysRef.current.has('KeyA')
        const movingRight = keysRef.current.has('ArrowRight') || keysRef.current.has('KeyD')
        state.playerX = Math.max(state.cameraX + 24, state.playerX + (220 + (movingRight ? 210 : 0) - (movingLeft ? 210 : 0)) * delta)
        state.distance = state.playerX
        state.cameraX = Math.max(0, state.playerX - bounds.width * 0.24)
        state.velocityY += GRAVITY * delta
        state.playerY += state.velocityY * delta
        state.grounded = false

        let landingY = floorY - PLAYER_HEIGHT
        if (state.velocityY >= 0) {
          for (const platform of state.platforms) {
            const playerLeft = state.playerX - state.cameraX
            const playerRight = playerLeft + PLAYER_WIDTH
            const platformLeft = platform.x - state.cameraX
            if (oldBottom <= platform.y + 7 && state.playerY + PLAYER_HEIGHT >= platform.y && playerRight > platformLeft && playerLeft < platformLeft + platform.width) {
              landingY = Math.min(landingY, platform.y - PLAYER_HEIGHT)
            }
          }
        }
        if (state.playerY >= landingY) {
          state.playerY = landingY
          state.velocityY = 0
          state.grounded = true
          state.jumpCount = 0
        }

        if (state.nextSpawn < state.distance + bounds.width + 400) {
          const spawnX = state.nextSpawn + 400 + Math.random() * 180
          const platformY = floorY - (74 + Math.random() * Math.min(110, bounds.height * 0.28))
          state.platforms.push({ x: spawnX, y: platformY, width: 96 + Math.random() * 65, height: 30 })
          state.pickups.push({ x: spawnX + 28, y: platformY - 22, taken: false }, { x: spawnX + 68, y: platformY - 22, taken: false })
          state.bugs.push({ x: spawnX + 218, y: floorY - 15, hit: false })
          state.pickups.push({ x: spawnX + 354, y: floorY - 26, taken: false })
          state.nextSpawn = spawnX + 570
        }

        const playerBox = { left: state.playerX - state.cameraX + 5, right: state.playerX - state.cameraX + PLAYER_WIDTH - 5, top: state.playerY + 8, bottom: state.playerY + PLAYER_HEIGHT }
        for (const pickup of state.pickups) {
          if (!pickup.taken && playerBox.right > pickup.x - state.cameraX - 11 && playerBox.left < pickup.x - state.cameraX + 11 && playerBox.bottom > pickup.y - 12 && playerBox.top < pickup.y + 12) {
            pickup.taken = true
            state.score += 10
          }
        }
        for (const bug of state.bugs) {
          if (!bug.hit && state.invulnerable <= 0 && playerBox.right > bug.x - state.cameraX - 12 && playerBox.left < bug.x - state.cameraX + 12 && playerBox.bottom > bug.y - 11 && playerBox.top < bug.y + 12) {
            if (state.velocityY > 120) {
              bug.hit = true
              state.score += 25
              state.velocityY = -JUMP_SPEED * 0.45
            } else {
              state.lives -= 1
              state.invulnerable = 1.5
              state.velocityY = -JUMP_SPEED * 0.55
              if (state.lives <= 0) setPhase('over')
            }
          }
        }
        state.invulnerable = Math.max(0, state.invulnerable - delta)
        state.platforms = state.platforms.filter((item) => item.x + item.width > state.cameraX - 100)
        state.pickups = state.pickups.filter((item) => item.x > state.cameraX - 100)
        state.bugs = state.bugs.filter((item) => item.x > state.cameraX - 100)
        setScore(state.score)
        setLives(state.lives)
      }

      drawScene(context, state, bounds.width, bounds.height, elapsed)
      animationFrame = window.requestAnimationFrame(tick)
    }

    animationFrame = window.requestAnimationFrame(tick)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      observer.disconnect()
    }
  }, [phase])

  useEffect(() => {
    const jump = () => {
      const state = stateRef.current
      if (phase === 'playing' && (state.grounded || state.jumpCount < 3)) {
        state.velocityY = state.grounded ? -JUMP_SPEED : Math.max(state.velocityY - 350, -1050)
        state.grounded = false
        state.jumpCount += 1
      }
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space'].includes(event.code)) event.preventDefault()
      keysRef.current.add(event.code)
      if (event.code === 'Space' || event.code === 'ArrowUp' || event.code === 'KeyW') jump()
      if (event.code === 'Escape' && phase === 'playing') setPhase('paused')
    }
    const onKeyUp = (event: KeyboardEvent) => keysRef.current.delete(event.code)
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('keyup', onKeyUp)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('keyup', onKeyUp)
    }
  }, [phase])

  const startGame = () => {
    const game = createGame()
    const canvasHeight = canvasRef.current?.getBoundingClientRect().height ?? 400
    game.playerY = canvasHeight - FLOOR_HEIGHT - PLAYER_HEIGHT
    stateRef.current = game
    setScore(0)
    setLives(3)
    setPhase('playing')
  }

  const hold = (code: string, down: boolean) => {
    if (down) keysRef.current.add(code)
    else keysRef.current.delete(code)
  }

  return <div className="arcade-shell">
    <div className="arcade-toolbar">
      <div className="arcade-score"><span>SCORE</span><strong>{String(score).padStart(5, '0')}</strong></div>
      <div className="arcade-lives" aria-label={`${lives} lives remaining`}><span>TRIES</span>{Array.from({ length: 3 }, (_, index) => <span className={index < lives ? 'life-dot' : 'life-dot spent'} key={index} />)}</div>
      <div className="arcade-controls-label"><span>MOVE</span><kbd>←</kbd><kbd>→</kbd><span>JUMP</span><kbd>SPACE</kbd></div>
      {phase === 'playing' && <button className="arcade-icon-button" onClick={() => setPhase('paused')} aria-label="Pause game" title="Pause game"><Pause size={18} /></button>}
      {(phase === 'over' || phase === 'paused') && <button className="arcade-icon-button" onClick={startGame} aria-label="Restart game" title="Restart game"><RotateCcw size={18} /></button>}
    </div>
    <div className="arcade-stage">
      <canvas ref={canvasRef} aria-label="A pixel-art platform game. Jump over bugs and collect glowing code fragments." />
      {(phase === 'ready' || phase === 'paused' || phase === 'over') && <div className="arcade-overlay">
        <p className="arcade-kicker">{phase === 'ready' ? 'A LITTLE SIDE QUEST' : phase === 'paused' ? 'RUN ON HOLD' : 'RUN COMPLETE'}</p>
        <h3>{phase === 'ready' ? <>Ready, <em>Mona?</em></> : phase === 'paused' ? <>Catch your <em>breath.</em></> : <>Nice little <em>run.</em></>}</h3>
        <p>{phase === 'ready' ? 'Leap over the bugs. Scoop up the code. See how far this build can go.' : phase === 'paused' ? 'Your score is safe. Pick up where you left off.' : `You collected ${score} points. The next run is yours.`}</p>
        <button className="arcade-start-button" onClick={phase === 'paused' ? () => setPhase('playing') : startGame}>{phase === 'paused' ? <Play size={17} /> : phase === 'ready' ? <Play size={17} /> : <RotateCcw size={17} />}{phase === 'paused' ? 'Resume run' : phase === 'ready' ? 'Start run' : 'Play again'}</button>
      </div>}
      <div className="arcade-stage-label"><span>MONA RUN / 001</span><span>BUILD {String(Math.floor(score / 10)).padStart(3, '0')}</span></div>
    </div>
    <div className="arcade-footer"><span>JUMP WITH SPACE OR ↑</span><span>COLLECT THE CODE FRAGMENTS <ArrowDown size={14} /></span><span>BUILT FOR A QUICK BREAK</span></div>
    <div className="arcade-touch-controls">
      <div className="arcade-touch-move"><button onPointerDown={() => hold('ArrowLeft', true)} onPointerUp={() => hold('ArrowLeft', false)} onPointerLeave={() => hold('ArrowLeft', false)} aria-label="Move left"><ArrowLeft size={20} /></button><button onPointerDown={() => hold('ArrowRight', true)} onPointerUp={() => hold('ArrowRight', false)} onPointerLeave={() => hold('ArrowRight', false)} aria-label="Move right"><ArrowRight size={20} /></button></div>
      <button className="arcade-touch-jump" onPointerDown={() => {
        const state = stateRef.current
        if (phase === 'playing' && (state.grounded || state.jumpCount < 3)) {
          state.velocityY = state.grounded ? -JUMP_SPEED : Math.max(state.velocityY - 350, -1050)
          state.grounded = false
          state.jumpCount += 1
        }
      }} aria-label="Jump"><ArrowDown size={18} />JUMP</button>
    </div>
  </div>
}