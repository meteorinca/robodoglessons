## Developer Brief: First Jupyter Chapter

### Product Overview
We’re building a cloud‑controlled robot that children program via hosted JupyterLite notebooks.  
The robot is pre‑built (ESP32) and comes alive with Gift Mode out of the box. In Creator Mode, the child’s Python code runs in the browser and sends commands to our cloud relay, which forwards them to the robot.

Your job: create the **first guided chapter**—a Jupyter notebook that introduces the robot and gives the child an immediate win.

---

### Robot Capabilities (MVP)
The robot exposes these commands via the cloud API:

| Python Method | Effect |
|---------------|--------|
| `robot.say(text)` | Speak a string (TTS) |
| `robot.eyes(mode)` | Change eye pattern: `"happy"`, `"sleepy"`, `"excited"`, `"normal"` |
| `robot.move(name)` | Trigger a motion: `"wave"`, `"dance"`, `"nod"`, `"shake_head"` |
| `robot.play_sound(name)` | Play a sound: `"boing"`, `"cheer"`, `"beep"` |
| `robot.set_name(name)` | Store the robot’s name (used in future lessons) |

For the first chapter we only need `say`, `eyes`, and maybe one `move`.

---

### Command Flow (How It Works)
1. Child writes Python in a notebook cell: `robot.say("Hello!")`
2. The custom `robot` Python library (running in Pyodide inside JupyterLite) calls a JavaScript function using `from js import fetch`.
3. JavaScript sends an HTTP request to our cloud API: `POST /command` with `{ robot_id, command: "say", args: {...} }`
4. Cloud relays the command to the robot over a persistent WebSocket.
5. Robot executes the command.

The child never sees this—they only use the clean `robot` API.

---

### What You Need to Build

#### 1. JupyterLite Site
- Hosted statically (Netlify/Vercel).  
- You’ll need to include our custom `robot` Python package (or embed its code in the notebook preamble).  
- JupyterLite uses Pyodide; we’ll provide a helper to make the bridge.

#### 2. Python Library (robot)
- A thin wrapper that translates method calls into HTTP requests to our cloud.  
- Should handle the robot ID: for the first chapter, we can hardcode it in a cell (the pairing step will be separate).  
- Must work in Pyodide (no `requests`—use `from js import fetch`).

Example:
```python
class Robot:
    def __init__(self, robot_id):
        self.id = robot_id
    async def say(self, text):
        await fetch('/api/command', method='POST', body=json.dumps({
            'robot_id': self.id,
            'command': 'say',
            'args': {'text': text}
        }))
```

Because the user will call `robot.say("hello")` and we need async handling, we may need to use `await` or wrap it in a synchronous helper. We can decide together.

#### 3. First Chapter Content
Create a Jupyter notebook with:

- **Title**: “Hello, Robot!”  
- **Goal**: The child makes the robot speak and change its eyes.  

**Structure**:
- **Intro cell** (Markdown): Explains what the robot can do, shows the `robot` object is already created.  
- **Code cell 1**: `robot.say("Hello, I'm your new robot!")` — immediate feedback.  
- **Code cell 2**: Change eye color: `robot.eyes("happy")` or `robot.eyes("sleepy")`.  
- **Code cell 3**: Combine: say something with a specific expression.  
- **Challenge**: Make the robot greet you by name: `robot.say("Hi " + name)` using a variable.  

The notebook should be self‑contained (all necessary imports and robot initialization are included in the first cell or hidden in a preamble).

#### 4. Pairing Integration (optional, can be separate)
For the first chapter we can assume the robot ID is already known (e.g., printed on the box and entered in an earlier pairing cell). If pairing isn’t built yet, we can have the child type in the robot ID in a cell. That’s acceptable for the MVP.

---

### API Contract (Cloud)

We’ll provide a simple REST endpoint:

- `POST /api/command`
  - Headers: `Content-Type: application/json`
  - Body: `{ "robot_id": "abc123", "command": "say", "args": { "text": "Hello" } }`
- Response: `{ "status": "ok" }` or an error.

You can test against a mock endpoint we’ll set up. We’ll provide the base URL (e.g., `https://api.yourrobot.com`).

---

### Deliverables

1. A working JupyterLite site (or a single notebook that can be opened in an existing JupyterLite installation) with the first chapter fully functional.  
2. The `robot` Python library as a file that can be imported.  
3. Documentation: how to embed the library in JupyterLite and how to call the cloud API.  
4. (Optional) a simple static page with the notebook embedded.

---

### Timeline & Next Steps

- Get the cloud API mock ready in 1 week.  
- You’ll need access to the JupyterLite build process; we can provide a starter template.  
- Aim for a first version of the notebook in **2 weeks** so we can test with real robots.

Let’s sync to discuss any Pyodide constraints (especially around async/await) and decide whether we want to hide async from the user or embrace it.