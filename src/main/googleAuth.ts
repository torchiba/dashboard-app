import { app, safeStorage, shell } from 'electron'
import { google } from 'googleapis'
import { createServer } from 'http'
import { existsSync, readFileSync, writeFileSync } from 'fs'
import { join } from 'path'
import type { Credentials } from 'google-auth-library'

const PORT = 42813
const REDIRECT_URI = `http://localhost:${PORT}`
const SCOPES = ['https://www.googleapis.com/auth/calendar.readonly']
const TOKEN_PATH = join(app.getPath('userData'), 'tokens.enc')

function createOAuthClient() {
  return new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET,
    REDIRECT_URI
  )
}

function saveTokens(tokens: Credentials): void {
  const encrypted = safeStorage.encryptString(JSON.stringify(tokens))
  writeFileSync(TOKEN_PATH, encrypted)
}

function loadTokens(): Credentials | null {
  if (!existsSync(TOKEN_PATH)) return null
  try {
    const encrypted = readFileSync(TOKEN_PATH)
    return JSON.parse(safeStorage.decryptString(encrypted))
  } catch {
    return null
  }
}

function waitForCode(): Promise<string> {
  return new Promise((resolve, reject) => {
    const server = createServer((req, res) => {
      const url = new URL(req.url!, `http://localhost:${PORT}`)
      const code = url.searchParams.get('code')
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
      res.end('<h1>認証完了！このタブを閉じてアプリに戻ってください。</h1>')
      server.close()
      if (code) resolve(code)
      else reject(new Error('認証コードを取得できませんでした'))
    })
    server.listen(PORT, () => {
      server.on('error', reject)
    })
  })
}

export async function startOAuthFlow(): Promise<void> {
  const oauth2 = createOAuthClient()
  const authUrl = oauth2.generateAuthUrl({ access_type: 'offline', scope: SCOPES, prompt: 'consent' })
  const codePromise = waitForCode()
  await shell.openExternal(authUrl)
  const code = await codePromise
  const { tokens } = await oauth2.getToken(code)
  saveTokens(tokens)
}

export async function getAuthenticatedClient() {
  const tokens = loadTokens()
  if (!tokens) return null
  const oauth2 = createOAuthClient()
  oauth2.setCredentials(tokens)
  // リフレッシュトークンで自動更新し直す
  oauth2.on('tokens', (newTokens) => {
    saveTokens({ ...tokens, ...newTokens })
  })
  return oauth2
}

export function isAuthenticated(): boolean {
  return existsSync(TOKEN_PATH)
}
