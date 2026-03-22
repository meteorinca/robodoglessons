Below is the Jupyter notebook for **Lesson 1: Name Your Robot Dog**. It’s designed to be hosted in your JupyterLite environment, giving the student a short, visual, and personal first experience. The notebook assumes the robot is already paired (via your website’s pairing flow) and that a local `robot` module is available.

---

```markdown
# Lesson 1: Name Your Robot Dog 🐾

Your robot dog is waiting to meet you!  
In this lesson, you’ll give it a name, make it talk, and see its eyes change.

> **Before you start:** Make sure your robot is turned on, connected to Wi‑Fi, and paired with this notebook.  
> (If you haven’t paired yet, go back to the “Pair Robot” page on our website.)

---

## Step 1: Connect to your robot

Run the cell below to import the robot library and connect to your robot.

```python
from robot import Robot
robot = Robot()
```

After you run it, you should see a message like `Connected to robot!` (if everything works).  
If you see an error, check that your robot is on and the pairing is still active.

---

## Step 2: Make it say something

Let’s hear your robot’s voice. Run this cell:

```python
robot.say("Hello! I'm your new robot dog.")
```

Did it speak? Try changing the message – put your own words between the quotes.

```python
# Try your own greeting!
robot.say("Hi there! I'm ready to play.")
```

---

## Step 3: Give it a name

Your robot doesn’t have a name yet. Choose one you like, then run the cell below.

```python
robot.set_name("Sparky")   # Replace Sparky with your robot's name
```

Now ask the robot to introduce itself:

```python
robot.say("My name is " + robot.name + "! Nice to meet you.")
```

(If `robot.name` doesn’t exist, just write the name again: `robot.say("My name is Sparky!")`)

---

## Step 4: Change its eyes

Your robot dog can show different moods with its eyes.  
Try these one by one:

```python
robot.set_eyes("happy")    # 😊
```

```python
robot.set_eyes("sleepy")   # 😴
```

```python
robot.set_eyes("excited")  # 😲
```

Which one do you like best?  
You can also combine it with speech:

```python
robot.set_eyes("happy")
robot.say("I'm so happy to meet you!")
```

---

## ✨ Challenge: A custom greeting

Create a greeting that includes your robot’s name and a fun fact about yourself.  
For example:

```python
robot.set_eyes("excited")
robot.say("My name is Sparky! I love to play fetch with code.")
```

Now write your own version below. Use `robot.say()` and `robot.set_eyes()` to make it special.

```python
# Your custom greeting here

```

---

## 🎉 Bonus: Make it do a trick

Your robot can also move! Try one of these motions:

```python
robot.play_motion("wave")   # wave a paw
```

```python
robot.play_motion("dance")  # do a little dance
```

```python
robot.play_motion("spin")   # spin around
```

If you want, make a short routine:

```python
robot.set_eyes("excited")
robot.say("Watch this!")
robot.play_motion("dance")
robot.say("Ta-da!")
```

---

## Great job!

You’ve given your robot a name, made it talk, changed its eyes, and even taught it a trick.  
Now your robot dog feels truly yours.

**Next lesson:** We’ll teach your robot to listen to you and answer questions!
```

---

## What the student sees

- **Short and focused** – only 6–8 code cells, each with an immediate result.
- **Personal** – they choose the name, customize the greeting, and see the robot react.
- **Visual** – emojis and simple instructions keep it friendly.
- **No theory dump** – they just type Python and see the robot come alive.

## Behind the scenes

- The `robot` module (provided by your site) automatically translates Python calls like `robot.say("Hello")` into local HTTP or WebSocket messages sent directly to the robot over Wi‑Fi.
- The student never sees the network layer – it’s all hidden inside `robot.py`.

This first lesson achieves the **“instant ownership”** goal and sets the stage for deeper lessons where the robot listens, answers questions, and plays games.