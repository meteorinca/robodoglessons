/* ══════════════════════════════════════════════
   lessons.js — Lesson Content
   Each lesson is a structured object rendered
   into the left panel dynamically.
   ══════════════════════════════════════════════ */

const LESSONS = {
  1: {
    title: 'Hello, Robot! 🐾',
    subtitle: 'Give your robot dog a name, make it speak, and watch its eyes change. This is your first adventure together!',
    sections: [
      {
        type: 'note',
        text: '💡 <strong>Before you start:</strong> Your robot is ready to go! Each code block has a <strong>▶ Run</strong> button — click it to see the magic happen.'
      },
      {
        type: 'heading',
        step: 1,
        text: 'Make it speak'
      },
      {
        type: 'paragraph',
        text: 'Let\'s hear your robot\'s voice! Click <strong>▶ Run</strong> on the code below — you\'ll see (and hear) the robot say hello.'
      },
      {
        type: 'code',
        id: 'code-say-hello',
        code: 'robot.say("Hello! I\'m your new robot dog.")',
        editable: false
      },
      {
        type: 'paragraph',
        text: 'Try changing the message — edit the text between the quotes and run it again!'
      },
      {
        type: 'code',
        id: 'code-say-custom',
        code: 'robot.say("Hi there! I\'m ready to play.")',
        editable: true
      },
      {
        type: 'hr'
      },
      {
        type: 'heading',
        step: 2,
        text: 'Give it a name'
      },
      {
        type: 'paragraph',
        text: 'Your robot doesn\'t have a name yet. Choose your favourite name and type it between the quotes below.'
      },
      {
        type: 'code',
        id: 'code-set-name',
        code: 'robot.set_name("Sparky")',
        editable: true
      },
      {
        type: 'paragraph',
        text: 'Now let\'s have the robot introduce itself:'
      },
      {
        type: 'code',
        id: 'code-introduce',
        code: 'robot.say("My name is " + robot.name + "! Nice to meet you.")',
        editable: false
      },
      {
        type: 'hr'
      },
      {
        type: 'heading',
        step: 3,
        text: 'Change its eyes'
      },
      {
        type: 'paragraph',
        text: 'Your robot dog can show different moods with its eyes. Try each of these — watch the robot preview change!'
      },
      {
        type: 'code',
        id: 'code-eyes-happy',
        code: 'robot.set_eyes("happy")    # 😊',
        editable: false
      },
      {
        type: 'code',
        id: 'code-eyes-sleepy',
        code: 'robot.set_eyes("sleepy")   # 😴',
        editable: false
      },
      {
        type: 'code',
        id: 'code-eyes-excited',
        code: 'robot.set_eyes("excited")  # 🤩',
        editable: false
      },
      {
        type: 'paragraph',
        text: 'You can combine speech and eyes together:'
      },
      {
        type: 'code',
        id: 'code-combo',
        code: 'robot.set_eyes("happy")\nrobot.say("I\'m so happy to meet you!")',
        editable: true
      },
      {
        type: 'hr'
      },
      {
        type: 'heading',
        step: 4,
        text: 'Teach it a trick'
      },
      {
        type: 'paragraph',
        text: 'Your robot can also move! Try one of these motions and watch the animation in the preview.'
      },
      {
        type: 'code',
        id: 'code-wave',
        code: 'robot.play_motion("wave")   # wave a paw',
        editable: false
      },
      {
        type: 'code',
        id: 'code-dance',
        code: 'robot.play_motion("dance")  # do a little dance',
        editable: false
      },
      {
        type: 'code',
        id: 'code-spin',
        code: 'robot.play_motion("spin")   # spin around',
        editable: false
      },
      {
        type: 'hr'
      },
      {
        type: 'challenge',
        title: '✨ Challenge: Create a greeting routine!',
        description: 'Combine everything you\'ve learned — set the eyes, say something, and do a motion. Write a short routine that makes the robot feel truly yours.'
      },
      {
        type: 'code',
        id: 'code-challenge',
        code: 'robot.set_eyes("excited")\nrobot.say("Watch this!")\nrobot.play_motion("dance")\nrobot.say("Ta-da!")',
        editable: true
      },
      {
        type: 'tip',
        text: '🎉 <strong>Great job!</strong> You\'ve given your robot a name, made it talk, changed its eyes, and taught it tricks. Now your robot dog feels truly yours! <strong>Next lesson:</strong> We\'ll teach your robot to listen to you and answer questions.'
      }
    ]
  }
};
