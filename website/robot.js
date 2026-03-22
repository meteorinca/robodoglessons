/* ══════════════════════════════════════════════
   robot.js — Robot API Layer
   Handles both Simulation and real WiFi robot
   connection. The C# robot exposes a REST API.
   ══════════════════════════════════════════════ */

class RobotAPI {
  constructor() {
    this.mode = 'simulation'; // 'simulation' | 'live'
    this.ip = null;
    this.pairCode = null;
    this.name = 'Your Robot';
    this.eyes = 'normal';
    this.mood = '😊';
    this.motion = 'idle';
    this.connected = false;
    this.sessionToken = null;

    // Callbacks UI can hook into
    this.onSay = null;
    this.onEyes = null;
    this.onMotion = null;
    this.onNameChange = null;
    this.onLog = null;
    this.onConnectionChange = null;
  }

  // ── Logging helper ──────────────────────────
  _log(message, type = 'info') {
    if (this.onLog) this.onLog(message, type);
  }

  // ── Connection ──────────────────────────────
  async connect(ip, code) {
    this.ip = ip.trim();
    this.pairCode = code.trim().toUpperCase();

    this._log(`Connecting to robot at ${this.ip}...`, 'info');

    try {
      const resp = await fetch(`http://${this.ip}:5000/api/pair`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: this.pairCode }),
        signal: AbortSignal.timeout(5000),
      });

      if (!resp.ok) {
        const err = await resp.text();
        throw new Error(err || `HTTP ${resp.status}`);
      }

      const data = await resp.json();
      this.sessionToken = data.token || data.session || null;
      this.connected = true;
      this.mode = 'live';
      this._log(`✅ Connected! Session: ${this.sessionToken ? this.sessionToken.substring(0, 8) + '...' : 'OK'}`, 'success');

      if (this.onConnectionChange) this.onConnectionChange(true);
      return { success: true };
    } catch (err) {
      this._log(`❌ Connection failed: ${err.message}`, 'error');
      return { success: false, error: err.message };
    }
  }

  disconnect() {
    this.connected = false;
    this.mode = 'simulation';
    this.sessionToken = null;
    this.ip = null;
    this.pairCode = null;
    this._log('Disconnected from robot.', 'warn');
    if (this.onConnectionChange) this.onConnectionChange(false);
  }

  // ── Send command to real robot ──────────────
  async _sendCommand(command, args) {
    if (this.mode === 'live' && this.connected) {
      try {
        const resp = await fetch(`http://${this.ip}:5000/api/command`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...(this.sessionToken ? { 'Authorization': `Bearer ${this.sessionToken}` } : {}),
          },
          body: JSON.stringify({ command, args }),
          signal: AbortSignal.timeout(5000),
        });

        if (!resp.ok) {
          const err = await resp.text();
          this._log(`⚠️ Robot error: ${err}`, 'error');
          return false;
        }

        return true;
      } catch (err) {
        this._log(`⚠️ Command failed: ${err.message}`, 'error');
        return false;
      }
    }
    return true; // Simulation always succeeds
  }

  // ── Robot Commands ──────────────────────────
  async say(text) {
    this._log(`🔊 robot.say("${text}")`, 'robot');
    await this._sendCommand('say', { text });
    if (this.onSay) this.onSay(text);
    return `Robot says: "${text}"`;
  }

  async set_name(newName) {
    this.name = newName;
    this._log(`📛 robot.set_name("${newName}")`, 'robot');
    await this._sendCommand('set_name', { name: newName });
    if (this.onNameChange) this.onNameChange(newName);
    return `Robot name set to: ${newName}`;
  }

  async set_eyes(mode) {
    const validModes = ['happy', 'sleepy', 'excited', 'normal', 'cool', 'angry', 'love'];
    if (!validModes.includes(mode)) {
      this._log(`❌ Invalid eye mode: "${mode}". Try: ${validModes.join(', ')}`, 'error');
      return `Error: invalid eye mode "${mode}"`;
    }
    this.eyes = mode;
    const moodMap = { happy: '😊', sleepy: '😴', excited: '🤩', normal: '🙂', cool: '😎', angry: '😠', love: '😍' };
    this.mood = moodMap[mode] || '🙂';
    this._log(`👀 robot.set_eyes("${mode}")`, 'robot');
    await this._sendCommand('eyes', { mode });
    if (this.onEyes) this.onEyes(mode);
    return `Eyes set to: ${mode}`;
  }

  async play_motion(name) {
    const validMotions = ['wave', 'dance', 'spin', 'nod', 'shake_head', 'sit', 'stand'];
    if (!validMotions.includes(name)) {
      this._log(`❌ Invalid motion: "${name}". Try: ${validMotions.join(', ')}`, 'error');
      return `Error: invalid motion "${name}"`;
    }
    this.motion = name;
    this._log(`💃 robot.play_motion("${name}")`, 'robot');
    await this._sendCommand('move', { name });
    if (this.onMotion) this.onMotion(name);

    // Reset motion status after a delay
    setTimeout(() => {
      this.motion = 'idle';
      if (this.onMotion) this.onMotion('idle');
    }, 2500);

    return `Playing motion: ${name}`;
  }

  async play_sound(name) {
    const validSounds = ['boing', 'cheer', 'beep', 'bark', 'woof'];
    if (!validSounds.includes(name)) {
      this._log(`❌ Invalid sound: "${name}". Try: ${validSounds.join(', ')}`, 'error');
      return `Error: invalid sound "${name}"`;
    }
    this._log(`🔔 robot.play_sound("${name}")`, 'robot');
    await this._sendCommand('play_sound', { name });
    return `Playing sound: ${name}`;
  }
}

// Global robot instance
const robot = new RobotAPI();
