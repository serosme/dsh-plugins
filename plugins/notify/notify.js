/**
 * Component: turn-end toast.
 *
 * Shows a Windows toast when a non-subagent Agent finishes a turn, unless the
 * turn ended by being aborted. Loaded as the `notify` row of the `dsh-plugins`
 * bundle; disabled from the Plugins page without touching anything else.
 */
import { execFile } from 'node:child_process'
import process from 'node:process'

export const name = 'dsh-plugins/notify'

const TOAST_SCRIPT = [
  `$m=[Windows.UI.Notifications.ToastNotificationManager,Windows.UI.Notifications,ContentType=WindowsRuntime]`,
  `$x=$m::GetTemplateContent(1)`,
  `[void]$x.GetElementsByTagName('text').Item(0).AppendChild($x.CreateTextNode('Done.'))`,
  `$m::CreateToastNotifier('DeepSeek Harness').Show([Windows.UI.Notifications.ToastNotification]::new($x))`,
].join(';')

export function apply(ctx) {
  const lastTurnEnd = new Map()

  ctx.on('session/event', (session, event) => {
    if (event.type === 'turn/end')
      lastTurnEnd.set(session.id, event.data.reason)
  })

  ctx.on('agent/status', ({ agent, status }) => {
    if (status !== 'idle' || agent.session.header.origin === 'subagent')
      return

    const reason = lastTurnEnd.get(agent.id)
    lastTurnEnd.delete(agent.id)

    if (reason?.kind === 'aborted' || process.platform !== 'win32')
      return

    execFile(
      'powershell.exe',
      [
        '-NoProfile',
        '-NonInteractive',
        '-Command',
        TOAST_SCRIPT,
      ],
      { windowsHide: true },
      () => {},
    )
  })
}
