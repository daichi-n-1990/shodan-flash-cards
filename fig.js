// Detailed figures: a human model in a simulated judogi. fig-body.json holds the two bodies, clip-<id>.json one technique:
// bone rotations per frame, plus the cloth's movement as a few blended shapes. Only the techniques listed in CLIPS have one;
// moves.js draws the rest. Tori wears white. Same interface as MOVES, with numbered steps on top.
{
// t = seconds into the clip. look = how far the camera swings round for this step, in degrees. near = [camera distance, x, y, z]: moves in on that spot in the room, for grips. arc = [who, bone, point, from, to]: the path that point really takes between two times. ring = [who, bone, point in the rest pose, radius in m]. arrow = [who, bone, point, direction in the room]
const CLIPS={
'uchi-mata':{dur:3.0,key:1.52,az:-84,el:7,dist:4.35,mid:[-.06,.02,.81],steps:[
 {t:.92,look:[-45,11],say:"Step in. Your sleeve hand leads: pull Uke's sleeve up and out to eye level, and draw the collar to you, so Uke comes up onto the toes.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.16]},
 {t:1.16,say:"Plant your back foot in front of Uke's feet, knee bent, and pull Uke's chest tight against your back. The sleeve hand keeps moving.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.5,say:"Sweep your other leg up between Uke's legs, so the back of your thigh lifts Uke's inner thigh.",ring:['T','thighR',[.03,-.14,.60],.17],arrow:['T','footR',[.02,-.195,.10],[.03,0,.34]]},
 {t:1.78,say:"Turn your head away and finish the arc: the sleeve hand comes round and down to your left hip, and rolls Uke over your thigh.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.86]}]},
'o-soto-gari':{dur:3.1,key:1.5,az:66,el:8,dist:4.35,mid:[.12,.12,.8],steps:[
 {t:.95,look:[34,2],say:"Step in deep. Your left foot lands level with Uke's right foot, just outside it, and your sleeve hand pulls Uke's arm tight to your side.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.28,say:"Bring your chest to Uke's and push the collar hand back towards Uke's right heel. All the weight goes on to that heel while your right leg swings through past Uke's hip.",ring:['U','footR',[.03,-.2,.03],.17],arrow:['T','footR',[.09,-.2,.03],[.26,0,.2]]},
 {t:1.5,look:[-34,1],say:"Reap. The back of your calf cuts back into the back of Uke's right calf and takes the leg away.",ring:['T','shinR',[-.04,-.17,.30],.17],arrow:['T','shinR',[-.04,-.17,.30],[-.34,-.10,.10]]},
 {t:1.93,look:[24,0],say:"Follow through: head down, leg high behind you. The sleeve hand keeps pulling to your left hip, so Uke lands on the back.",ring:['T','footR',[.09,-.2,.03],.15],arc:['T','footR',[.09,-.2,.03],1.32,1.96]}]},
'o-soto-otoshi':{dur:2.95,key:1.55,az:66,el:8,dist:4.35,mid:[.12,.12,.8],steps:[
 {t:.8,look:[34,2],say:"Step in deep beside Uke. Your left foot lands level with Uke's right foot, just outside it, and the sleeve hand pulls Uke's arm tight to your side.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.25,say:"Chest to chest, tip Uke on to the right heel. Lift your right knee high, past Uke's hip.",ring:['T','shinR',[.03,-.17,.5],.15],arrow:['T','shinR',[.03,-.17,.5],[.05,0,.3]]},
 {t:1.52,look:[-34,1],say:"Slide the back of your thigh down the back of Uke's right thigh. The leg goes down, not back and up.",ring:['T','thighR',[-.05,-.14,.60],.17],arrow:['T','thighR',[-.05,-.14,.60],[-.08,0,-.32]]},
 {t:1.85,look:[24,0],say:"Your foot finishes on the mat behind you. Press down through both hands, so Uke drops straight down on to the back.",ring:['T','footR',[.09,-.2,.03],.17],arc:['T','footR',[.09,-.2,.03],1.28,1.86]}]},
'hiza-guruma':{dur:2.9,key:1.27,az:136,el:10,dist:4.6,mid:[-.12,.2,.74],steps:[
 {t:.72,look:[-32,0],say:"Step back, sink your hips and draw Uke towards you, so the weight tips on to the front foot.",ring:['U','footL',[.09,.2,.03],.17]},
 {t:1.1,look:[45,8],say:"Come up and put your right foot outside Uke's left foot, toes turned in. The sleeve hand starts to pull out and round.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.26,say:"Set the sole of your left foot on Uke's right knee with your leg long. The foot blocks the knee. It doesn't kick.",ring:['U','shinR',[.05,-.17,.49],.16]},
 {t:1.42,look:[-32,2],say:"Turn to your left and pull the sleeve round in a big circle, like turning a steering wheel. Uke wheels over the blocked knee.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.78,1.54]}]},
'sasae-tsurikomi-ashi':{dur:2.9,key:1.27,az:116,el:9,dist:4.55,mid:[-.12,.14,.76],steps:[
 {t:.95,look:[65,10],say:"Step your right foot past the outside of Uke's left foot and turn the toes in.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.09,say:"Lift with both hands as if to stand Uke on tiptoe. The sleeve hand goes up and out, and you lean back a little.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.6,1.16]},
 {t:1.24,say:"Prop the front of Uke's right ankle with the sole of your left foot. The foot stays still while Uke's body keeps coming.",ring:['U','footR',[.06,-.2,.09],.16]},
 {t:1.6,say:"Turn to your left and bring the sleeve hand round and down in front of you. Uke wheels over the propped ankle.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.6,1.76]}]},
'harai-goshi':{dur:3.0,key:1.33,az:112,el:9,dist:4.6,mid:[-.08,.2,.76],steps:[
 {t:.9,look:[28,6],say:"Step in and start to turn. The sleeve hand leads: pull Uke's sleeve up and out to eye level, so Uke comes up onto the toes.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.16]},
 {t:1.09,look:[50,8],say:"Bring your left foot round beside your right, hips lower than Uke's, and pull Uke's chest tight against your back.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.28,look:[12,0],say:"Sweep your right leg back and up against the front and outside of Uke's right thigh. It stays outside Uke's legs, not between them.",ring:['T','thighR',[-.02,-.14,.62],.17],arrow:['T','footR',[.02,-.195,.10],[.26,.02,.26]]},
 {t:1.62,say:"Turn your head to the left and finish the arc: the sleeve hand comes round and down past your left hip, and Uke goes over your hip.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.76]}]},
'de-ashi-harai':{dur:2.8,key:1.2,az:62,el:9,dist:4.35,mid:[-.02,-.02,.76],steps:[
 {t:.82,say:"Draw Uke forward with the sleeve, so the right foot steps out in front. Turn your left hip open, ready to swing.",ring:['U','footR',[.03,-.2,.03],.17]},
 {t:1.0,say:"Just before Uke's weight settles on that foot, place your left sole against the outside of the ankle. Keep your little toe close to the mat.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.17,look:[38,2],say:"Sweep the foot across in front of Uke. Your sole stays on the ankle, and the sleeve hand pulls down at the same moment.",ring:['U','footR',[.03,-.2,.05],.17],arrow:['U','footR',[.03,-.2,.05],[-.06,-.40,.14]]},
 {t:1.44,say:"Finish the pull down to your left hip, like turning a steering wheel. The feet go one way, the shoulders go the other, and Uke lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.9,1.5]}]},
'okuri-ashi-harai':{dur:2.9,key:1.25,az:62,el:9,dist:4.5,mid:[.02,-.28,.76],steps:[
 {t:.58,say:"Step sideways to your right and take Uke with you. Uke's left foot goes first, and the right foot has to follow.",ring:['U','footL',[.03,.2,.03],.17]},
 {t:1.02,say:"As the right foot closes up to the left one, reach your left sole to the outside of its ankle. Lift a little with both hands.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.2,look:[38,2],say:"Sweep that foot into the other one, so both feet leave the mat together, along the line you were already moving.",ring:['U','footR',[.03,-.2,.05],.17],arrow:['U','footR',[.03,-.2,.05],[-.02,-.42,.14]]},
 {t:1.52,say:"Pull the sleeve down to your left hip. Uke's feet fly out to the side, and Uke lands on the back beside your feet.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.9,1.58]}]},
'ko-soto-gari':{dur:2.9,key:1.25,az:30,el:9,dist:4.35,mid:[.3,.12,.76],steps:[
 {t:.84,say:"Walk round to Uke's right side, left foot then right foot, until you stand close beside Uke.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.04,say:"Pull the sleeve down and push the collar back, so Uke's weight goes on to the right heel.",ring:['U','footR',[.03,-.2,.03],.17]},
 {t:1.2,say:"Put your left sole on the back of that heel and reap it forward, the way Uke's toes point. Your foot skims the mat.",ring:['T','footL',[.09,.2,.03],.17],arrow:['T','footL',[.09,.2,.03],[-.36,-.02,.08]]},
 {t:1.5,say:"Keep pulling the sleeve down towards your left hip. Uke sits down where the foot was and rolls on to the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.0,1.62]}]},
'ko-soto-gake':{dur:2.9,key:1.2,az:30,el:9,dist:4.35,mid:[.3,.12,.76],steps:[
 {t:.86,say:"Step round to Uke's right side and bring your chest tight against Uke's chest.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.08,say:"Bend your left knee and hook your calf round the back of Uke's right calf, from the outside.",ring:['T','shinL',[-.04,.17,.30],.17]},
 {t:1.24,say:"Drive your whole weight back over that leg through your chest, and lift the hooked leg. It's a hook and a push, not a kick at the heel.",ring:['T','shinL',[-.04,.17,.30],.17],arrow:['T','chest',[.12,0,1.3],[.36,-.06,-.06]]},
 {t:1.52,say:"Put your left foot down beside Uke and go with the fall. Keep hold of the sleeve, so Uke lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.0,1.6]}]},
'o-uchi-gari':{dur:2.95,key:1.36,az:-28,el:9,dist:4.4,mid:[.28,-.02,.76],steps:[
 {t:.7,look:[-78,3],say:"Draw Uke towards you, then step your right foot in between Uke's feet.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.0,look:[-78,3],say:"Bring your left foot up behind your right heel, turn your side in and press your chest to Uke's.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.3,say:"Slide your right leg through and reap Uke's left leg from the inside. Your toes draw a wide arc on the mat.",ring:['T','shinR',[-.04,-.17,.30],.17],arc:['T','footR',[.09,-.2,.03],1.14,1.46]},
 {t:1.56,say:"Push back and down with both hands over the leg you took, and step in with your left foot as Uke lands.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.1,1.7]}]},
'ko-uchi-gari':{dur:2.95,key:1.32,az:100,el:9,dist:4.4,mid:[.28,.02,.76],steps:[
 {t:.7,look:[62,4],say:"Draw Uke towards you, then step your right foot in between Uke's feet.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.0,look:[62,4],say:"Bring your left foot up behind your right heel and get close, so your chest is against Uke's.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.3,look:[-62,2],say:"Put your right sole behind Uke's right heel, from the inside, and reap it the way Uke's toes point. Your foot skims the mat.",ring:['U','footR',[.03,-.2,.05],.17],arrow:['U','footR',[.03,-.2,.05],[-.36,.16,.08]]},
 {t:1.56,say:"Push back and down with both hands over that heel, and step in with your left foot as Uke sits down and lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.1,1.7]}]},
'ashi-guruma':{dur:3.0,key:1.24,az:128,el:9,dist:4.6,mid:[-.12,.08,.76],steps:[
 {t:.74,say:"Step in with your right foot and turn. The sleeve hand leads up and out to eye level. Keep some space between your hips and Uke's.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.1]},
 {t:.98,say:"Bring your left foot round behind you and stand on it. Lift your right knee, ready to open the leg.",ring:['T','shinR',[.03,-.17,.5],.15]},
 {t:1.2,say:"Lay your leg across both of Uke's legs, almost straight, with the back of your lower calf just above Uke's right knee. The leg is a bar. It doesn't sweep.",ring:['T','shinR',[-.03,-.18,.2],.16]},
 {t:1.56,say:"Turn your head to the left and bring the sleeve hand round and down to your left hip. Uke wheels over your leg.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.7]}]},
'o-guruma':{dur:3.0,key:1.24,az:128,el:9,dist:4.6,mid:[-.08,.1,.8],steps:[
 {t:.74,say:"Step in with your right foot and turn. The sleeve hand leads up and out to eye level, so Uke comes up on to the toes.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.1]},
 {t:.97,say:"Bring your left foot round behind you and stand on it. Lift your right knee high.",ring:['T','shinR',[.03,-.17,.5],.15]},
 {t:1.2,say:"Open the leg high across the front of both of Uke's thighs, just below the belt. Lean away to the left to balance it.",ring:['T','thighR',[-.04,-.15,.62],.17],arrow:['T','footR',[.02,-.195,.10],[.10,.10,.24]]},
 {t:1.56,say:"Turn your head to the left and bring the sleeve hand round and down to your left hip. Uke wheels over your raised leg.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.7]}]},
'o-soto-guruma':{dur:3.1,key:1.48,az:14,el:9,dist:4.5,mid:[.26,.06,.8],steps:[
 {t:.95,look:[86,2],say:"Step in deep. Your left foot lands level with Uke's right foot, just outside it, and your sleeve hand pulls Uke's arm tight to your side.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.3,look:[50,2],say:"Bring your chest to Uke's and tip Uke back on to the right heel. Your right leg swings through past Uke's hip.",ring:['U','footR',[.03,-.2,.03],.17]},
 {t:1.46,say:"Reach your leg right across behind both of Uke's legs. The back of your thigh is against Uke's right thigh, and your foot is past the left leg.",ring:['T','shinR',[-.03,-.18,.2],.16]},
 {t:1.62,say:"Sweep both legs up together while your hands pull down to your left. Uke turns over your thigh like a wheel and lands on the back.",ring:['T','thighR',[-.05,-.14,.60],.17],arc:['T','footR',[.09,-.2,.03],1.44,1.86]}]},
'hane-goshi':{dur:3.0,key:1.3,az:140,el:9,dist:4.6,mid:[-.08,.2,.76],steps:[
 {t:.9,look:[-12,4],say:"Step in and turn. The sleeve hand leads up and out to eye level, and the other hand pulls Uke's chest tight against your back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],.36,1.16]},
 {t:1.08,say:"Bring your left foot round beside your right and stand on it with the knee bent. Your right hip stays tight against Uke.",ring:['T','footL',[.09,.2,.03],.17]},
 {t:1.18,say:"Bend your right leg with the knee pointing out to the side, and set your shin across the front of Uke's right leg. Your foot is on the inside, between Uke's legs.",ring:['T','shinR',[.0,-.17,.36],.18]},
 {t:1.4,look:[-20,0],say:"Spring. Straighten your left knee and flick the bent leg up and back, while the sleeve hand comes round to your left hip. The hip and the leg lift Uke together.",ring:['T','shinR',[.03,-.17,.5],.16],arrow:['T','shinR',[.03,-.17,.5],[.16,.04,.30]]}]},
'seoi-nage':{dur:3.0,key:1.28,az:118,el:9,dist:4.6,mid:[-.08,.06,.76],steps:[
 {t:0.8,say:"Step in with your right foot and turn. The sleeve hand pulls Uke's sleeve up and out to eye level, so Uke comes up on to the toes.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,1.0]},
 {t:1.0,say:"Fold your right elbow in under Uke's right armpit. The collar hand keeps its grip.",ring:['T','farmR',[.03,-.36,1.2],0.13]},
 {t:1.16,say:"Bend your knees until your hips are lower than Uke's, and fit your back tight against Uke's chest.",ring:['T','pelvis',[.02,-.1,.95],0.2]},
 {t:1.52,say:"Straighten your knees, bow forward and pull the sleeve down to your left hip. Uke rolls over your right shoulder.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,1.66]}]},
'ippon-seoi-nage':{dur:3.0,key:1.28,az:118,el:9,dist:4.6,mid:[-.08,.06,.76],steps:[
 {t:0.72,say:"Pull the sleeve up and out with your left hand as your right foot steps in. Your right hand lets go of the collar.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,1.0]},
 {t:0.98,look:[48, 5],say:"Swing your right arm in under Uke's right armpit and bend it up, so Uke's upper arm sits in the crook of your elbow.",ring:['T','farmR',[.03,-.36,1.2],0.14]},
 {t:1.16,say:"Turn right in with your knees bent and your back tight against Uke's chest. Keep the arm clamped to your shoulder.",ring:['T','pelvis',[.02,-.1,.95],0.2]},
 {t:1.52,say:"Straighten your knees, bow forward and pull the clamped arm down across you. Uke comes over your right shoulder.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,1.66]}]},
'tai-otoshi':{dur:3.0,key:1.3,az:112,el:9,dist:4.6,mid:[-.12,.08,.74],steps:[
 {t:0.72,say:"Step in with your right foot and turn. Both hands draw Uke forward, with the sleeve hand up at eye level.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,1.0]},
 {t:0.94,say:"Bring your left foot round behind you and bend that knee. Leave a gap: your hips don't touch Uke.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.14,say:"Stretch your right leg across, low in front of Uke's right foot. You are on the ball of that foot, with the knee slightly bent.",ring:['T','shinR',[-.03,-.18,.2],0.17]},
 {t:1.5,say:"Pull the sleeve round and down to your left hip and push with the collar hand. Uke falls over your leg.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,1.7]}]},
'kata-guruma':{dur:3.4,key:1.8,az:72,el:10,dist:5.0,mid:[-.15,.05,.95],steps:[
 {t:0.7,say:"Step back with your left foot and pull Uke's sleeve up and towards you, so Uke has to step forward.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.32,0.72]},
 {t:1.12,say:"Drop low. Your head goes under Uke's right armpit, and your right arm goes between Uke's legs and round the right thigh.",ring:['T','handR',[.27,-.505,1.045],0.13]},
 {t:1.78,say:"Stand up with Uke lying across both your shoulders. Your legs do the lifting, and your back stays straight.",ring:['U','spine',[.0,0,1.05],0.22]},
 {t:2.1,say:"Pull the sleeve down and push the thigh up, so Uke tips off your left shoulder, head first, and lands in front of you.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.7,2.45]}]},
'sukui-nage':{dur:3.3,key:1.72,az:-52,el:9,dist:4.9,mid:[.5,-.04,.8],steps:[
 {t:1.12,say:"Let go of your grips and step round to Uke's right side, until your left foot is behind Uke's heels.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.45,say:"Bend your knees and lean across in front of Uke. Your left arm goes round to the far thigh, and your right hand takes the near one.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:1.72,say:"Straighten your knees, push your hips forward and scoop the thighs up. Uke's feet leave the mat in front.",ring:['U','shinL',[.03,.17,.5],0.16],arrow:['U','shinL',[.03,.17,.5],[-.10,0,.32]]},
 {t:2.14,say:"Keep the legs coming up and over. Uke's head goes down behind, and Uke lands on the back at your feet.",ring:['U','shinL',[.03,.17,.5],0.16]}]},
'uki-otoshi':{dur:3.0,key:1.12,az:112,el:9,dist:4.6,mid:[-.12,.1,.74],steps:[
 {t:0.64,say:"Step well back with your left foot and draw Uke after you, so Uke's right foot has to come forward.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:0.88,say:"As Uke's weight comes on to that front foot, sink low and start to turn to your left.",ring:['U','footR',[.03,-.2,.03],0.17]},
 {t:1.12,say:"Pull the sleeve hand sharply out and down past your left hip, and push the same way with the collar hand. Only your hands do the throw.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.6,1.42]},
 {t:1.5,say:"Uke goes over the front foot, to the right front corner. Keep turning and hold the sleeve until Uke is down.",ring:['T','handL',[.27,.505,1.045],.11]}]},
'sumi-otoshi':{dur:3.0,key:1.1,az:186,el:9,dist:4.7,mid:[.4,.06,.78],steps:[
 {t:0.78,look:[-68, 0],say:"Step deep past Uke with your left foot. It lands outside Uke's right foot, a little behind it.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.02,say:"Bring your chest in close and tip Uke on to the right heel.",ring:['U','footR',[.03,-.2,.03],0.17]},
 {t:1.22,say:"Drive with both hands towards Uke's right back corner. The sleeve hand goes down and the collar hand pushes. Your legs don't touch Uke's.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.66,1.6]},
 {t:1.6,say:"Keep driving down over that corner. Uke's feet fly up, and Uke turns over and lands on the back.",ring:['T','handL',[.27,.505,1.045],.11]}]},
'uki-goshi':{dur:3.0,key:1.2,az:118,el:9,dist:4.6,mid:[-.08,.12,.76],steps:[
 {t:0.8,look:[-72, 4],say:"Step in with your right foot and slide your right arm under Uke's left arm and round the waist.",ring:['T','handR',[.27,-.505,1.045],0.13]},
 {t:1.06,say:"Put only your right hip against Uke, with your knees almost straight. Hold Uke's chest tight to your side.",ring:['T','pelvis',[.0,-.14,.92],0.19]},
 {t:1.3,say:"Twist your hips and shoulders to the left. Don't lift: Uke rides on the side of your hip and swings round it.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.5,1.5]},
 {t:1.7,say:"Keep turning and pull the sleeve round in front of you. Uke wheels round your hip and lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.5,1.86]}]},
'o-goshi':{dur:3.0,key:1.2,az:118,el:9,dist:4.6,mid:[-.08,.08,.76],steps:[
 {t:0.8,look:[-72, 4],say:"Step in with your right foot and slide your right arm under Uke's left arm and round the waist.",ring:['T','handR',[.27,-.505,1.045],0.13]},
 {t:1.06,say:"Bend your knees and put your hips all the way in, lower than Uke's, until your right hip sticks out past Uke's right side.",ring:['T','pelvis',[.0,-.1,.92],0.2]},
 {t:1.26,say:"Straighten your knees. That lifts Uke's feet off the mat, with Uke lying across the back of your hips.",ring:['T','pelvis',[-.08,0,.92],0.2],arrow:['T','pelvis',[-.08,0,.92],[0,0,.3]]},
 {t:1.62,say:"Turn to the left, bow forward and pull the sleeve down to your left hip. Uke goes over your hips.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.5,1.8]}]},
'koshi-guruma':{dur:3.0,key:1.2,az:118,el:9,dist:4.6,mid:[-.08,.08,.78],steps:[
 {t:0.78,look:[-72, 4],say:"Step in with your right foot and put your right arm over Uke's left shoulder and round the neck.",ring:['T','handR',[.27,-.505,1.045],0.13]},
 {t:1.04,say:"Bend your knees and push your hips right through, well past Uke's right side.",ring:['T','pelvis',[.0,-.1,.92],0.2]},
 {t:1.24,say:"Hold Uke's head tight to your side and pull the sleeve round to your left, so Uke tips over the back of your hips.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.5,1.5]},
 {t:1.6,say:"Keep turning, look to the left and pull the sleeve down to your left hip. Uke wheels over your hips.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.5,1.8]}]},
'tsurikomi-goshi':{dur:3.0,key:1.14,az:118,el:9,dist:4.6,mid:[-.08,.06,.76],steps:[
 {t:0.78,say:"Step in and turn. The sleeve hand pulls high, and the collar hand pushes up under Uke's chin, so Uke stands up on tiptoe.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,0.98]},
 {t:1.04,say:"Keep the collar grip and drop into a deep squat. Your hips go in at the height of Uke's thighs.",ring:['T','pelvis',[-.02,0,.92],0.21]},
 {t:1.3,say:"Straighten your knees. Your hips come up under Uke and lift both feet off the mat.",ring:['T','pelvis',[-.08,0,.92],0.2],arrow:['T','pelvis',[-.08,0,.92],[0,0,.3]]},
 {t:1.62,say:"Bow forward, turn to the left and pull the sleeve down to your left hip. Uke goes over your hips.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.5,1.8]}]},
'tsuri-goshi':{dur:3.0,key:1.2,az:118,el:9,dist:4.6,mid:[-.08,.08,.76],steps:[
 {t:0.82,look:[-72, 4],say:"Step in and reach your right arm over Uke's left arm and down the back, to take hold of the belt.",ring:['T','handR',[.27,-.505,1.045],0.13]},
 {t:1.06,say:"Turn in with your knees bent, and pull Uke up tight on to your right hip with the belt hand.",ring:['T','pelvis',[.0,-.1,.92],0.2]},
 {t:1.28,look:[-72, 4],say:"Straighten your knees and lift with the belt hand at the same moment, so Uke's feet leave the mat.",ring:['T','handR',[.27,-.505,1.045],0.13],arrow:['T','handR',[.27,-.505,1.045],[0,0,.3]]},
 {t:1.62,say:"Turn to the left and pull the sleeve down to your left hip. Uke goes over your hips.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.5,1.8]}]},
'utsuri-goshi':{dur:3.4,key:1.4,az:-68,el:9,dist:4.9,mid:[.0,-.06,.86],steps:[
 {t:0.92,say:"Uke turns in for a hip throw. Drop your hips and hug Uke round the waist from behind.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:1.42,say:"Push your belly forward and lift Uke high, so Uke's legs swing out in front.",ring:['T','pelvis',[.06,0,.95],0.2],arrow:['T','pelvis',[.06,0,.95],[.08,0,.3]]},
 {t:1.82,say:"While Uke is in the air, turn to the right and slide your left hip across in front. Uke comes down with the belly on that hip.",ring:['T','pelvis',[.0,.12,.92],0.2]},
 {t:2.14,say:"Catch Uke's left sleeve and keep turning. Uke goes over your left hip and lands on the back.",ring:['T','handR',[.27,-.505,1.045],0.12],arc:['T','handR',[.27,-.505,1.045],1.7,2.42]}]},
'ushiro-goshi':{dur:3.3,key:1.5,az:-70,el:9,dist:4.9,mid:[-.1,.04,.86],steps:[
 {t:0.94,say:"Uke turns in for a hip throw. Drop your hips lower than Uke's and hug Uke round the waist from behind.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:1.46,say:"Straighten your knees and push your belly forward and up. Uke's feet swing up in front of you.",ring:['T','pelvis',[.06,0,.95],0.2],arrow:['T','pelvis',[.06,0,.95],[.06,0,.3]]},
 {t:1.8,say:"When Uke is lying flat in the air, turn a little to your left, so there is room to put Uke down in front of you.",ring:['T','pelvis',[-.02,0,.93],0.2]},
 {t:2.2,say:"Drop Uke straight down on to the back in front of you, and go down with your arms so the landing is controlled.",ring:['T','handL',[.27,.505,1.045],.11]}]},
'tomoe-nage':{dur:3.2,key:1.52,az:-82,el:9,dist:5.4,mid:[-.62,.0,.62],steps:[
 {t:0.8,say:"Pull Uke forward and up with both hands, and step your left foot in between Uke's feet.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.22,say:"Sit down close to your left heel and put your right foot on Uke's lower belly, with the knee bent.",ring:['T','footR',[.09,-.2,.03],0.17]},
 {t:1.54,say:"Roll on to your back and keep pulling with both hands. Straighten the leg to push Uke up over your head.",ring:['T','footR',[.09,-.2,.03],0.17],arrow:['T','footR',[.09,-.2,.03],[-.16,0,.28]]},
 {t:1.86,say:"Keep pulling the hands down towards the mat above your head. Uke makes a big circle and lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.3,2.0]}]},
'sumi-gaeshi':{dur:3.2,key:1.5,az:-70,el:9,dist:5.4,mid:[-.62,.0,.6],steps:[
 {t:0.8,say:"Pull Uke forward into a stoop, and step your left foot in between Uke's feet.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.24,say:"Sit down close to your left heel and hook your right instep under Uke's left thigh, from the inside.",ring:['T','footR',[.09,-.2,.03],0.17]},
 {t:1.52,say:"Roll on to your back and lift the thigh with your instep, while both hands pull Uke over your head.",ring:['T','footR',[.09,-.2,.03],0.17],arrow:['T','footR',[.09,-.2,.03],[-.16,0,.28]]},
 {t:1.86,say:"Finish the lift and keep pulling with your hands. Uke turns over above you and lands on the back.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],1.3,2.0]}]},
'ura-nage':{dur:3.3,key:1.7,az:68,el:9,dist:5.2,mid:[-.7,.12,.8],steps:[
 {t:0.94,say:"Uke turns in to attack. Drop your hips and hug Uke, left arm round the back and right hand on the belly.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:1.44,say:"Push your belly forward and up, and lift Uke off the mat against your chest.",ring:['T','pelvis',[.06,0,.95],0.2],arrow:['T','pelvis',[.06,0,.95],[-.04,0,.3]]},
 {t:1.72,say:"Arch and fall straight back, still holding tight. Your feet stay on the mat.",ring:['T','chest',[.1,0,1.25],0.2]},
 {t:2.06,say:"Throw Uke over your left shoulder as your back lands. Tuck your chin in.",ring:['T','uarmL',[.03,.16,1.44],0.15]}]},
'yoko-otoshi':{dur:3.1,key:1.28,az:96,el:14,dist:5.0,mid:[-.22,.42,.55],steps:[
 {t:0.62,say:"Pull Uke's sleeve down and out, so the weight goes on to the outside of the right foot.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,0.9]},
 {t:0.98,say:"Slide your left leg along the outside of Uke's right foot, and let your hips drop close to it.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.24,say:"Fall on to your left side and pull Uke down with you, sideways over that leg.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.6,1.5]},
 {t:1.62,say:"Keep pulling with the sleeve hand. Uke turns over beside you and lands on the back.",ring:['T','handL',[.27,.505,1.045],.11]}]},
'tani-otoshi':{dur:3.1,key:1.36,az:52,el:12,dist:4.8,mid:[.55,.22,.62],steps:[
 {t:0.94,say:"Step out to Uke's right side and bring your chest against Uke's side.",ring:['T','footR',[.09,-.2,.03],0.17]},
 {t:1.14,say:"Drop your hips low and slide your left leg along the mat behind both of Uke's heels.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.36,say:"Sit down beside Uke and pull with both hands towards the back corner. Uke can't step back over your leg.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.8,1.7]},
 {t:1.72,say:"Go on to your side with the fall. Uke comes down over your leg and lands on the back.",ring:['T','handL',[.27,.505,1.045],.11]}]},
'hane-makikomi':{dur:3.2,key:1.5,az:118,el:10,dist:4.8,mid:[-.05,.2,.68],steps:[
 {t:1.14,say:"Step in and turn, then set your bent right leg across the front of Uke's right leg, knee pointing out.",ring:['T','shinR',[.0,-.17,.36],0.18]},
 {t:1.34,say:"Spring the leg and hip up together. At the same time let go of the collar and swing your right arm over Uke's right arm.",ring:['T','handR',[.27,-.505,1.045],0.13]},
 {t:1.56,say:"Clamp Uke's arm under your armpit and keep turning to the left, reaching your right hand down towards the mat.",ring:['T','farmR',[.03,-.36,1.2],0.15]},
 {t:2.0,say:"Roll down with Uke, still holding the arm. You land with your back across Uke's chest, so go down with control in training.",ring:['T','chest',[-.1,0,1.25],0.2]}]},
'soto-makikomi':{dur:3.3,key:1.24,az:104,el:10,dist:4.7,mid:[-.05,.12,.68],steps:[
 {t:0.98,say:"Step in with your right foot and turn. Let go of the collar and swing your right arm up and over Uke's right arm.",ring:['T','handR',[.27,-.505,1.045],0.13]},
 {t:1.22,look:[50, 2],say:"Clamp that arm tight under your armpit, with your back against Uke's chest. The sleeve hand keeps pulling.",ring:['T','farmR',[.03,-.36,1.2],0.15]},
 {t:1.5,say:"Sink your hips low and keep turning to the left, so Uke rolls up on to your back.",ring:['T','pelvis',[-.02,0,.92],0.21]},
 {t:2.1,say:"Roll down to the mat with the arm still clamped. You land across Uke's chest, so go down with control in training.",ring:['T','chest',[-.1,0,1.25],0.2]}]},
'uki-waza':{dur:3.1,key:1.3,az:98,el:11,dist:5.2,mid:[-.6,.2,.6],steps:[
 {t:0.64,say:"Pull Uke to the right front corner, so all the weight goes on to the right foot.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.36,0.92]},
 {t:0.98,say:"Stretch your left leg out and set it against the outside of Uke's right foot, so that foot can't step.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.26,say:"Fall on to your left side and keep pulling to the corner. Your leg blocks the foot, and Uke tips over it.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.7,1.5]},
 {t:1.66,say:"Follow through with both hands. Uke turns over above you and lands on the back, beyond your head.",ring:['T','handL',[.27,.505,1.045],.11]}]},
'yoko-wakare':{dur:3.1,key:1.36,az:84,el:11,dist:5.2,mid:[-.62,.0,.58],steps:[
 {t:0.62,say:"Pull Uke forward on to the toes with both hands.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:0.94,say:"Slide both feet out in front of Uke's right foot, legs together, and keep your body straight like a plank.",ring:['T','footR',[.09,-.2,.03],0.19]},
 {t:1.3,say:"Fall back across the front of Uke, still pulling hard. Uke has nothing to step on to and tips over you.",ring:['T','chest',[.1,0,1.2],0.2]},
 {t:1.64,say:"Keep pulling. Uke rolls over your body and lands on the back, beyond your head.",ring:['T','handL',[.27,.505,1.045],.11],arc:['T','handL',[.27,.505,1.045],0.86,1.8]}]},
'yoko-guruma':{dur:3.3,key:1.6,az:196,el:10,dist:5.0,mid:[.1,-.45,.7],steps:[
 {t:0.94,look:[104, 0],say:"Uke turns in to attack. Drop your hips and hug Uke, left arm round the back and right hand on the belly.",ring:['T','handR',[.27,-.505,1.045],0.13]},
 {t:1.14,look:[104, 0],say:"Uke bends forward so you can't lift. Don't fight it. Use that forward bend.",ring:['U','chest',[.1,0,1.3],0.2]},
 {t:1.46,look:[150, 2],say:"Swing round in front of Uke and slide your right leg in between Uke's legs.",ring:['T','footR',[.09,-.2,.03],0.17]},
 {t:1.74,say:"Drop to your side underneath, still hugging tight. Uke wheels over you and lands on the back.",ring:['T','chest',[.1,0,1.25],0.2]}]},
'yoko-gake':{dur:3.1,key:1.2,az:-32,el:10,dist:4.7,mid:[.02,.24,.66],steps:[
 {t:0.72,look:[-46, 0],say:"Draw Uke up on to the toes and tip Uke straight over to the right side.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:0.98,look:[-46, 0],say:"Put your left sole against the outside of Uke's right ankle. Your little toe stays close to the mat.",ring:['T','footL',[.09,.2,.03],0.17]},
 {t:1.2,say:"Sweep the foot across and let yourself fall to your left, so your whole weight pulls Uke down.",ring:['T','footL',[.09,.2,.03],0.17],arrow:['T','footL',[.09,.2,.03],[.02,-.34,.12]]},
 {t:1.5,look:[16, 12],say:"Land on your left side next to Uke. Keep hold of the sleeve, so Uke comes down flat on the back.",ring:['T','handL',[.27,.505,1.045],.11]}]},
'ude-hishigi-juji-gatame':{dur:4.9,key:3.2,az:-50,el:25,dist:3.75,mid:[.62,.3,.45],steps:[
 {t:1.3,say:"Kneel close at Uke's right side. Catch the wrist with both hands, Uke's thumb pointing up, and hug it to your chest. Slide your right foot in against Uke's ribs.",ring:['U','handR',[.206,-.486,1.077],.15]},
 {t:2.12,say:"Step your left foot over Uke's face and put it down past the neck. Squat low and keep the arm upright between your thighs.",ring:['T','footL',[.09,.2,.03],.16],arc:['T','footL',[.09,.2,.03],1.5,2.36]},
 {t:3.2,look:[14,5],say:"Sit down close to your right heel and lie back, still hugging the wrist. Squeeze your knees together, so the arm can't slip out and the elbow rests on the front of your hips.",ring:['U','farmR',[.019,-.354,1.202],.12]},
 {t:4.1,look:[14,5],say:"Raise your hips and pull the wrist to your chest. Uke's elbow is pressed the wrong way over your hips. Go slowly, and let go as soon as Uke taps.",ring:['T','pelvis',[.1,0,.93],.17],arrow:['T','pelvis',[.1,0,.93],[0,0,.26]]}]},
'ude-garami':{dur:4.7,key:2.5,az:-98,el:17,dist:3.7,mid:[.62,-.12,.36],steps:[
 {t:.95,look:[30,2],say:"Uke reaches up for your collar with the left hand. Catch that wrist with your left hand.",ring:['U','handL',[.206,.486,1.077],.13]},
 {t:1.5,say:"Lean over Uke's chest and press the wrist down on to the mat, level with Uke's head and palm up, so the arm is bent at a right angle.",ring:['U','handL',[.206,.486,1.077],.13],arc:['U','handL',[.206,.486,1.077],.95,1.45]},
 {t:2.5,say:"Slide your right arm under Uke's upper arm and take hold of your own left wrist.",ring:['T','handR',[.27,-.505,1.045],.13]},
 {t:3.5,say:"Keep the wrist on the mat and your chest heavy on Uke's, and lift Uke's elbow with your right forearm. Go slowly, and let go as soon as Uke taps.",ring:['U','farmL',[.019,.354,1.202],.12],arrow:['U','farmL',[.019,.354,1.202],[0,0,.24]]}]},
'ude-hishigi-ude-gatame':{dur:4.4,key:2.2,az:-72,el:17,dist:4.0,mid:[.55,.2,.46],steps:[
 {t:1.1,say:"Uke reaches up for your collar with the left arm. Lean in and trap the wrist between your neck and your right shoulder.",ring:['U','handL',[.206,.486,1.077],.13]},
 {t:1.7,say:"Put your right hand behind Uke's elbow, then your left hand on top of it.",ring:['U','farmL',[.019,.354,1.202],.13]},
 {t:2.25,look:[-104,10],say:"Stay close, with your right shin against Uke's belly. Uke is now up on the right side, with the arm stretched straight.",ring:['T','shinR',[.03,-.17,.40],.16]},
 {t:3.3,say:"Straighten your back and pull the elbow in to your chest with both hands. Go slowly, and let go as soon as Uke taps.",ring:['U','farmL',[.019,.354,1.202],.13],arrow:['U','farmL',[.019,.354,1.202],[.05,.26,.02]]}]},
'ude-hishigi-waki-gatame':{dur:4.6,key:2.4,az:-74,el:16,dist:4.1,mid:[.02,-.12,.5],steps:[
 {t:.95,say:"You both kneel side by side, facing the same way. Turn to Uke and catch the right wrist.",ring:['U','handR',[.206,-.486,1.077],.13]},
 {t:1.45,say:"Draw Uke's arm across your front and swing your left arm over the top of it.",ring:['T','farmL',[.02,.354,1.202],.16]},
 {t:2.3,say:"Clamp the arm under your left armpit and hold the wrist with both hands. Uke's elbow points up.",ring:['T','uarmL',[.02,.22,1.33],.15]},
 {t:3.3,say:"Drop your weight through the armpit on to the arm, just above the elbow, while your hands lift the wrist. Go slowly, and let go as soon as Uke taps.",ring:['T','uarmL',[.02,.22,1.33],.15],arrow:['T','uarmL',[.02,.22,1.33],[0,0,-.24]]}]},
'ude-hishigi-hiza-gatame':{dur:4.9,key:2.5,az:-84,el:18,dist:4.3,mid:[.0,-.06,.46],steps:[
 {t:1.24,look:[178,2],say:"You both kneel, holding collar and sleeve. Let go of the sleeve, circle your left arm over Uke's right arm and clamp that arm under your armpit, with your hand on the elbow.",ring:['T','handL',[.27,.505,1.045],.14]},
 {t:1.5,say:"Put your right foot against the top of Uke's left thigh and lie back on to your right side, so Uke is pulled down after you.",ring:['T','footR',[.09,-.2,.03],.16]},
 {t:2.5,look:[-34,14],say:"Bring your left knee over on top of Uke's elbow, with your left foot on Uke's back.",ring:['T','shinL',[.03,.152,.49],.15]},
 {t:3.6,look:[-34,14],say:"Keep the wrist clamped, push Uke away with your right foot and press the knee down on the elbow. Go slowly, and let go as soon as Uke taps.",ring:['T','shinL',[.03,.152,.49],.15],arrow:['T','shinL',[.03,.152,.49],[.02,-.06,-.24]]}]},
'ude-hishigi-hara-gatame':{dur:4.6,key:2.4,az:-80,el:16,dist:4.1,mid:[.0,-.12,.5],steps:[
 {t:.9,say:"You both kneel side by side, facing the same way. Catch Uke's right wrist with your right hand.",ring:['U','handR',[.206,-.486,1.077],.13]},
 {t:1.45,say:"Pull the arm across in front of you and put your left arm over Uke's back to the far shoulder, so Uke comes down on to one hand and both knees.",ring:['T','handL',[.27,.505,1.045],.12],arc:['U','handR',[.206,-.486,1.077],.9,1.7]},
 {t:2.3,say:"Pin the wrist on your right thigh, just above the knee. Uke's elbow lies against your belly.",ring:['U','handR',[.206,-.486,1.077],.13]},
 {t:3.4,look:[-42,2],say:"Press the shoulder down and push your belly forward against the elbow. Go slowly, and let go as soon as Uke taps.",ring:['T','spine',[.1,0,1.04],.16],arrow:['T','spine',[.1,0,1.04],[0,-.28,0]]}]},
'kesa-gatame':{dur:4.4,key:3.0,az:32,el:17,dist:3.6,mid:[.36,.26,.32],steps:[
 {t:1.2,look:[60,14],say:"Kneel at Uke's right side. Wrap Uke's right arm across your body and clamp it under your left armpit. Hold the sleeve and keep your left elbow tight against your ribs, so the arm is trapped.",ring:['T','uarmL',[.02,.24,1.31],.17]},
 {t:1.75,look:[-24,14],say:"Lean over Uke and reach your right arm past the head to the far side. Rest that hand on the mat.",ring:['T','handR',[.27,-.505,1.045],.14]},
 {t:2.25,look:[62,16],say:"Step your left foot back, then slide your right leg through underneath you, towards Uke's head, and sit down against Uke's ribs.",ring:['T','footR',[.09,-.2,.03],.16],arc:['T','footR',[.09,-.2,.03],1.75,2.7]},
 {t:3.7,say:"Bring your right arm in under Uke's neck. Rest your chest on Uke's chest, keep your left elbow tight on the trapped arm, spread your legs wide and put your head down beside Uke's.",ring:['T','handR',[.27,-.505,1.045],.14]}]},
'kuzure-kesa-gatame':{dur:4.4,key:3.0,az:32,el:17,dist:3.6,mid:[.36,.2,.3],steps:[
 {t:1.2,look:[60,14],say:"Kneel at Uke's right side. Wrap Uke's right arm across your body and clamp it under your left armpit. Hold the sleeve and keep your left elbow tight against your ribs, so the arm is trapped.",ring:['T','uarmL',[.02,.24,1.31],.17]},
 {t:2.0,look:[-98,16],say:"Lean across and put your right hand down between Uke's left arm and ribs. Slide it up under that armpit until it cups the top of the far shoulder.",ring:['T','handR',[.27,-.505,1.045],.13],arc:['T','handR',[.27,-.505,1.045],1.35,2.15]},
 {t:2.3,look:[62,16],say:"With your left foot stepped back, slide your right leg through underneath you, towards Uke's head, and sit down against Uke's ribs.",ring:['T','footR',[.09,-.2,.03],.16],arc:['T','footR',[.09,-.2,.03],1.75,2.7]},
 {t:3.7,look:[-84,10],say:"Rest your chest across Uke's chest and bring your head down over the far shoulder. Keep hugging that shoulder, keep your left elbow tight on the trapped arm, and spread your legs wide.",ring:['T','handR',[.27,-.505,1.045],.13]}]},
'kata-gatame':{dur:4.4,key:3.0,az:32,el:17,dist:3.9,mid:[.4,.2,.38],steps:[
 {t:1.15,look:[-48,14],say:"Kneel at Uke's right side. Take the right wrist and push the elbow with your left hand, so Uke's right arm goes across the face to the far side.",ring:['U','handR',[.206,-.486,1.077],.13],arc:['U','handR',[.206,-.486,1.077],.45,1.2]},
 {t:1.62,look:[-124,4],say:"Drop your right knee against Uke's side, stretch your left leg out behind you, and reach your right arm over the far shoulder down to the mat.",ring:['T','handR',[.27,-.505,1.045],.14]},
 {t:2.15,look:[-12,4],say:"Slide your right arm back under Uke's neck. Bring your left hand in from the near side and join your hands.",ring:['T','handL',[.27,.505,1.045],.13]},
 {t:3.6,look:[-122,10],say:"Put your head down beside Uke's, so Uke's own arm is squeezed between your neck and Uke's neck. Pull your arms tight, press your chest down and push off your left foot.",ring:['U','farmR',[.019,-.354,1.202],.17]}]},
'kami-shiho-gatame':{dur:4.4,key:2.8,az:-62,el:17,dist:4.1,mid:[.52,0,.38],steps:[
 {t:.55,say:"Kneel behind Uke's head, facing the feet, with one knee on each side of the head.",ring:['T','shinL',[.03,.152,.49],.15]},
 {t:1.35,look:[-6,-2],say:"Lean forward and run both hands along the mat, in under Uke's shoulders and upper arms.",ring:['T','handL',[.27,.505,1.045],.13],arc:['T','handL',[.27,.505,1.045],.6,1.45]},
 {t:2.05,look:[-10,-4],say:"Take hold of the belt at both of Uke's sides. Uke's arms now lie on top of yours.",ring:['T','handL',[.27,.505,1.045],.13]},
 {t:3.6,look:[-84,14],say:"Lower your chest on to Uke's chest and turn your head to one side on the belly. Pull the belt towards you, squeeze your elbows in and keep your weight low.",ring:['T','head',[.05,0,1.66],.17]}]},
'kuzure-kami-shiho-gatame':{dur:4.4,key:2.8,az:-66,el:17,dist:4.1,mid:[.52,.08,.38],steps:[
 {t:.85,look:[6,4],say:"Kneel beside Uke's head and right shoulder, facing in at an angle. Pick up Uke's right wrist with your left hand.",ring:['U','handR',[.206,-.486,1.077],.13]},
 {t:1.5,look:[150,2],say:"Circle your right arm round the outside of that arm and in under the shoulder. Take the back of the collar, so Uke's arm is trapped under your right armpit.",ring:['T','farmR',[.02,-.354,1.202],.16]},
 {t:2.2,look:[-6,-2],say:"Reach over the far shoulder with your left hand, run it under that arm and take hold of the belt at Uke's side.",ring:['T','handL',[.27,.505,1.045],.13],arc:['T','handL',[.27,.505,1.045],1.2,2.15]},
 {t:3.6,look:[-94,16],say:"Lower your chest on to Uke's and put your head down on the far side of the belly. Pull with both hands, and keep the trapped arm clamped and your weight low.",ring:['U','farmR',[.019,-.354,1.202],.16]}]},
'yoko-shiho-gatame':{dur:4.6,key:3.0,az:-78,el:17,dist:4.1,mid:[.28,.02,.38],steps:[
 {t:.95,look:[120,6],say:"Kneel at Uke's right side. Lay Uke's right arm out on the mat, away from the body, and put your left knee against the armpit.",ring:['T','shinL',[.03,.152,.49],.15],arc:['U','handR',[.206,-.486,1.077],.4,1.0]},
 {t:1.75,look:[-62,2],say:"Put your right arm down between Uke's legs and round under the far thigh. Take hold of the belt at the far hip.",ring:['T','handR',[.27,-.505,1.045],.14]},
 {t:2.35,look:[46,14],say:"Bring your left arm round Uke's head and under the neck. Take the collar at the far shoulder.",ring:['T','handL',[.27,.505,1.045],.13],arc:['T','handL',[.27,.505,1.045],1.45,2.25]},
 {t:3.8,say:"Pull both arms in towards you and rest your chest on Uke's chest. Put your head down on the far side, with your hips low and your knees against Uke's ribs.",ring:['T','head',[.05,0,1.66],.17]}]},
'tate-shiho-gatame':{dur:4.4,key:3.0,az:32,el:17,dist:3.9,mid:[.32,.08,.38],steps:[
 {t:1.1,look:[-48,14],say:"Kneel at Uke's right side and push Uke's right arm across the face to the far side.",ring:['U','handR',[.206,-.486,1.077],.13],arc:['U','handR',[.206,-.486,1.077],.45,1.15]},
 {t:1.45,look:[-162,4],say:"Lean down with your right hand on the mat beyond Uke, and swing your right leg over the belly to the far side.",ring:['T','footR',[.09,-.2,.03],.16],arc:['T','footR',[.09,-.2,.03],1.0,1.85]},
 {t:2.3,look:[-12,4],say:"Sit astride Uke. Slide your right arm back under the neck and join your hands, with Uke's arm trapped between your two heads.",ring:['U','farmR',[.019,-.354,1.202],.16]},
 {t:3.6,look:[-128,4],say:"Clamp Uke's body between your knees and tuck your feet in against the thighs. Keep your chest and head low, and squeeze your arms.",ring:['T','shinR',[.03,-.152,.49],.16]}]},
'nami-juji-jime':{dur:4.6,key:2.6,az:-78,el:20,dist:3.7,mid:[.36,0,.4],steps:[
 {t:1.3,look:[22,10],near:[1.5,.56,-.03,.19],say:"Sit astride Uke. Slide your left hand, palm down, into Uke's left collar, as far back beside the neck as it will go. The thumb goes inside the collar and the four fingers outside. Close your fist.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:1.72,look:[34,14],near:[2.0,.55,0,.27],say:"Bring your right arm over the top of your left arm and across Uke's face to the other side of the neck.",ring:['T','handR',[.27,-.505,1.045],.12],arc:['T','handR',[.27,-.505,1.045],1.2,2.05]},
 {t:2.32,look:[84,30],near:[1.55,.6,0,.2],say:"Take that side of the collar in the same way: palm down, thumb inside, four fingers outside. Your wrists now cross in front of Uke's throat, the right one on top.",ring:['T','handR',[.27,-.505,1.045],.11]},
 {t:3.8,look:[66,-2],near:[2.4,.5,0,.27],say:"Lean forward and bring your chest down. Pull with both hands and let your elbows go out to the sides, so your forearms press on both sides of the neck. Go slowly, and let go as soon as Uke taps.",ring:['T','farmR',[.02,-.354,1.202],.14]}]},
'gyaku-juji-jime':{dur:4.6,key:2.6,az:-78,el:20,dist:3.7,mid:[.36,0,.4],steps:[
 {t:1.32,look:[33,15],near:[1.5,.56,-.03,.19],say:"Sit astride Uke. Slide your left hand, palm up, into Uke's left collar, as far back beside the neck as it will go. The four fingers go inside the collar and the thumb stays outside, over the edge.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:1.78,look:[66,16],near:[1.9,.55,0,.27],say:"Bring your right arm over the top of your left arm, palm up as well, with the fingers pointing into the other side of the collar.",ring:['T','handR',[.27,-.505,1.045],.12],arc:['T','handR',[.27,-.505,1.045],1.2,2.08]},
 {t:2.38,look:[88,30],near:[1.55,.6,0,.2],say:"Slide the right hand in the same way: palm up, four fingers inside, thumb outside. Your wrists now cross in front of Uke's throat, the right one on top.",ring:['T','handR',[.27,-.505,1.045],.11]},
 {t:3.8,look:[66,-2],near:[2.4,.5,0,.27],say:"Lean forward and bring your chest down. Pull with both hands and let your elbows go out to the sides, so your forearms press on both sides of the neck. Go slowly, and let go as soon as Uke taps.",ring:['T','farmR',[.02,-.354,1.202],.14]}]},
'kata-juji-jime':{dur:4.6,key:2.6,az:-78,el:20,dist:3.7,mid:[.36,0,.4],steps:[
 {t:1.4,look:[33,15],near:[1.5,.56,-.03,.19],say:"Sit astride Uke. Slide your left hand, palm up, into Uke's left collar, as far back beside the neck as it will go. The four fingers go inside the collar and the thumb stays outside, over the edge.",ring:['T','handL',[.27,.505,1.045],.11]},
 {t:1.72,look:[34,14],near:[2.0,.55,0,.27],say:"Turn your right hand palm down. Bring that arm over the top of your left arm and across Uke's face to the other side of the neck.",ring:['T','handR',[.27,-.505,1.045],.12],arc:['T','handR',[.27,-.505,1.045],1.2,2.05]},
 {t:2.32,look:[84,30],near:[1.55,.6,0,.2],say:"Take that side of the collar palm down: thumb inside, four fingers outside. So one palm faces up and the other down. Your wrists cross in front of Uke's throat, the right one on top.",ring:['T','handR',[.27,-.505,1.045],.11]},
 {t:3.8,look:[66,-2],near:[2.4,.5,0,.27],say:"Lean forward and bring your chest down. Pull with both hands and let your elbows go out to the sides, so your forearms press on both sides of the neck. Go slowly, and let go as soon as Uke taps.",ring:['T','farmR',[.02,-.354,1.202],.14]}]},
'hadaka-jime':{dur:4.6,key:3.2,az:28,el:13,dist:3.7,mid:[.0,0,.45],steps:[
 {t:.4,look:[-72,4],say:"Uke sits. Kneel close behind on your left knee, with your right knee up and your right foot flat on the mat, outside Uke's right hip.",ring:['T','footR',[.09,-.2,.03],.17]},
 {t:1.32,look:[-4,2],near:[2.0,.05,0,.68],say:"Put your left hand beside Uke's neck, palm up, just above the left shoulder. Bring your right arm round the front of the neck, palm down, so the thumb side of your wrist lies against the throat.",ring:['T','handR',[.206,-.486,1.077],.12],arc:['T','handR',[.27,-.505,1.045],.98,1.42]},
 {t:1.8,look:[16,8],near:[1.35,.07,.12,.70],say:"Lay your right palm on your left palm, with the two hands crossed. Hook the fingers of each hand round the other hand and close them.",ring:['T','handR',[.27,-.505,1.045],.11]},
 {t:3.7,look:[38,0],near:[3.1,-.02,0,.46],say:"Put your head down against the left side of Uke's head. Move your hips back, so Uke leans back off balance, and pull your forearm in to the throat. Go slowly, and let go as soon as Uke taps.",ring:['T','head',[.05,0,1.66],.17]}]},
'okuri-eri-jime':{dur:5.2,key:2.75,az:28,el:13,dist:3.7,mid:[.0,0,.45],steps:[
 {t:1.05,look:[6,2],near:[2.0,.08,.05,.60],say:"Kneel close behind Uke, left knee down and right foot flat outside Uke's right hip. Bring your left hand through under Uke's left armpit, take hold of the left lapel and pull it down, so the collar is tight.",ring:['T','handL',[.27,.505,1.045],.12]},
 {t:1.78,look:[4,4],near:[1.6,.08,.05,.66],say:"Bring your right arm round the front of Uke's neck and take the left side of the collar, as high beside the neck as you can. The thumb goes inside and the four fingers outside.",ring:['T','handR',[.27,-.505,1.045],.11],arc:['T','handR',[.27,-.505,1.045],1.0,1.55]},
 {t:2.6,look:[-10,2],near:[1.7,.08,.02,.62],say:"Let go with your left hand and take the right lapel instead, a little below your right hand.",ring:['T','handL',[.27,.505,1.045],.12],arc:['T','handL',[.27,.505,1.045],1.86,2.2]},
 {t:4.4,look:[40,0],near:[3.1,-.02,0,.46],say:"Put your head tight against the left side of Uke's head and move your hips back, so Uke leans back off balance. Pull the left lapel round the neck with your right hand and pull straight down with your left. Go slowly, and let go as soon as Uke taps.",ring:['T','head',[.05,0,1.66],.17]}]},
'kata-ha-jime':{dur:5.4,key:3.3,az:20,el:13,dist:3.9,mid:[-.06,.08,.5],steps:[
 {t:1.05,look:[14,2],near:[2.0,.08,.05,.60],say:"Kneel close behind Uke, left knee down and right foot flat outside Uke's right hip. Bring your left hand through under Uke's left armpit, take hold of the left lapel and pull it down, so the collar is tight.",ring:['T','handL',[.27,.505,1.045],.12]},
 {t:1.7,look:[12,4],near:[1.6,.08,.05,.66],say:"Bring your right arm round the front of Uke's neck and take the left side of the collar, as high beside the neck as you can. The thumb goes inside and the four fingers outside.",ring:['T','handR',[.27,-.505,1.045],.11],arc:['T','handR',[.27,-.505,1.045],1.0,1.55]},
 {t:2.3,look:[4,0],near:[2.5,0,.2,.66],say:"Let go with your left hand and lift Uke's left arm up from underneath, so it rests in the crook of your elbow.",ring:['T','farmL',[.019,.354,1.202],.16],arc:['T','handL',[.27,.505,1.045],1.78,2.3]},
 {t:4.5,look:[172,-6],near:[2.3,-.1,.04,.64],say:"Keep that arm hooked. Slide your hand in behind Uke's head and down under your own right arm. Turn to your right, step your right foot back and pull the collar round the neck with your right hand. Go slowly, and let go as soon as Uke taps.",ring:['T','handL',[.27,.505,1.045],.12]}]}};
const raw=(s,T)=>{const r=atob(s),u=new Uint8Array(r.length);for(let i=0;i<r.length;i++)u[i]=r.charCodeAt(i);return new T(u.buffer)};
let G,V,R,scene,cam,sun,body=null,wait=null,men={},clips={};
const get=u=>fetch(u).then(r=>{if(!r.ok)throw Error(u);return r.json()});
function build(d){
  G=window.THREE;V=G.Vector3;R=new G.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});R.shadowMap.enabled=true;R.shadowMap.type=G.PCFSoftShadowMap;R.outputEncoding=G.sRGBEncoding;
  scene=new G.Scene();const sky=new G.Color(0xa9bdc4);scene.background=sky;scene.fog=new G.Fog(sky,7,15);cam=new G.PerspectiveCamera(27,1,.1,40);cam.up.set(0,0,1);
  scene.add(new G.HemisphereLight(0xf4f8ff,0x5f6660,.5));sun=new G.DirectionalLight(0xfff4e6,.8);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-2.1,right:2.1,top:2.1,bottom:-2.1,near:.5,far:10});sun.shadow.bias=-.0007;sun.shadow.normalBias=.012;sun.shadow.radius=3;scene.add(sun,sun.target);
  // tatami, with seams so you can see how far each foot travels
  const c=document.createElement('canvas');c.width=c.height=512;const x=c.getContext('2d');x.fillStyle='#a3b394';x.fillRect(0,0,512,512);for(let i=0;i<9000;i++){x.fillStyle=i%2?'rgba(255,255,255,.035)':'rgba(40,60,30,.035)';x.fillRect(Math.random()*512,Math.random()*512,9,1.5)}
  x.strokeStyle='rgba(52,66,46,.55)';x.lineWidth=3;x.strokeRect(0,0,512,512);x.beginPath();x.moveTo(256,0);x.lineTo(256,512);x.stroke();const tx=new G.CanvasTexture(c);tx.wrapS=tx.wrapT=G.RepeatWrapping;tx.repeat.set(12,12);tx.anisotropy=8;tx.encoding=G.sRGBEncoding;
  const fl=new G.Mesh(new G.PlaneGeometry(24,24),new G.MeshStandardMaterial({map:tx,roughness:.95}));fl.receiveShadow=true;fl.position.set(.3,.35,0);scene.add(fl);
  body={par:d.par,head:d.head,nb:d.bones.length,ix:Object.fromEntries(d.bones.map((b,i)=>[b,i])),parts:d.parts.map((p,k)=>({...p,x:Float32Array.from(raw(p.x,Int16Array),v=>v/1.8e4),i:raw(p.i,Uint8Array),w:raw(p.w,Uint8Array),f:raw(p.f,Uint16Array),cloth:k<d.ncloth}))};
  for(const[who,gi]of[['T',0xe4e1d9],['U',0x1c4494]]){const M={gi:new G.MeshStandardMaterial({color:gi,roughness:.92,side:G.DoubleSide}),belt:new G.MeshStandardMaterial({color:0x17171a,roughness:.7,side:G.DoubleSide}),skin:new G.MeshStandardMaterial({color:0xcdbfb2,roughness:.62})};
    men[who]={B:new Float32Array(body.nb*12),W:new Float32Array(body.nb*12),parts:body.parts.map(p=>{const g=new G.BufferGeometry();g.setAttribute('position',new G.BufferAttribute(new Float32Array(p.n*3),3));g.setAttribute('normal',new G.BufferAttribute(new Float32Array(p.n*3),3));g.setIndex(new G.BufferAttribute(p.f,1));const m=new G.Mesh(g,M[p.kind]);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;scene.add(m);return{p,g}})}}}
function load(id){return clips[id]??=(async()=>{wait??=get('fig-body.json').then(d=>{if(!body)build(d)});const [,c]=await Promise.all([wait,get('clip-'+id+'.json')]);
    for(const w of'TU'){const o=c[w];o.q=raw(o.q,Int16Array);o.p=raw(o.p,Float32Array);o.co=raw(o.co,Float32Array);o.ba=raw(o.ba,Int8Array)}
    clips[id].c=c;return c})().catch(e=>{delete clips[id];throw e})}
// bone matrices (3x4, rows) at time t: turn about the rest joint, then move with the parent
function pose(c,w,t){const o=c[w],m=men[w],n=body.nb,B=m.B,f=Math.min(Math.max(t*c.fps,0),c.n-1.001),a=f|0,u=f-a,P=m.P??=new Float32Array(n*3);
  for(let i=0;i<n;i++){const A=(a*n+i)*4,C=A+n*4;let s=0;const q=[0,0,0,0];let d=0;for(let k=0;k<4;k++)d+=o.q[A+k]*o.q[C+k];const g=d<0?-1:1;for(let k=0;k<4;k++){q[k]=o.q[A+k]*(1-u)+g*o.q[C+k]*u;s+=q[k]*q[k]}s=1/Math.sqrt(s);const x=q[0]*s,y=q[1]*s,z=q[2]*s,r=q[3]*s;
    const L=[1-2*(y*y+z*z),2*(x*y-z*r),2*(x*z+y*r),2*(x*y+z*r),1-2*(x*x+z*z),2*(y*z-x*r),2*(x*z-y*r),2*(y*z+x*r),1-2*(x*x+y*y)],p=body.par[i],b=i*12,h=body.head[i];
    if(p<0){for(let k=0;k<9;k++)B[b+(k/3|0)*4+k%3]=L[k];for(let k=0;k<3;k++)P[k]=o.p[a*3+k]*(1-u)+o.p[a*3+3+k]*u}
    else{const e=p*12,j=body.head[p],dx=h[0]-j[0],dy=h[1]-j[1],dz=h[2]-j[2];for(let y1=0;y1<3;y1++){const g0=B[e+y1*4],g1=B[e+y1*4+1],g2=B[e+y1*4+2];for(let x1=0;x1<3;x1++)B[b+y1*4+x1]=g0*L[x1]+g1*L[3+x1]+g2*L[6+x1];P[i*3+y1]=P[p*3+y1]+g0*dx+g1*dy+g2*dz}}
    for(let k=0;k<3;k++)B[b+k*4+3]=P[i*3+k]-B[b+k*4]*h[0]-B[b+k*4+1]*h[1]-B[b+k*4+2]*h[2]}
  return{a,u}}
const at=(w,bone,p)=>{const B=men[w].B,b=body.ix[bone]*12;return new V(...[0,4,8].map(r=>B[b+r]*p[0]+B[b+r+1]*p[1]+B[b+r+2]*p[2]+B[b+r+3]))};
function dress(c,w,{a,u}){const o=c[w],m=men[w],B=m.B,K=o.k,nv=o.ba.length/K/3,D=m.D??=new Float32Array(nv*3);D.fill(0);
  for(let k=0;k<K;k++){const s=o.co[a*K+k]*(1-u)+o.co[(a+1)*K+k]*u;if(Math.abs(s)<1e-7)continue;const z=k*nv*3;for(let i=0,e=nv*3;i<e;i++)D[i]+=o.ba[z+i]*s}
  let off=0;for(const{p,g}of m.parts){const X=g.attributes.position.array,N=g.attributes.normal.array,x=p.x,I=p.i,Wt=p.w;
    for(let v=0;v<p.n;v++){const j=v*3;let a0=x[j],a1=x[j+1],a2=x[j+2];if(p.cloth){a0+=D[off+j];a1+=D[off+j+1];a2+=D[off+j+2]}let r0=0,r1=0,r2=0;for(let k=v*4;k<v*4+4;k++){const s=Wt[k];if(!s)continue;const b=I[k]*12,q=s/255;r0+=q*(B[b]*a0+B[b+1]*a1+B[b+2]*a2+B[b+3]);r1+=q*(B[b+4]*a0+B[b+5]*a1+B[b+6]*a2+B[b+7]);r2+=q*(B[b+8]*a0+B[b+9]*a1+B[b+10]*a2+B[b+11])}X[j]=r0;X[j+1]=r1;X[j+2]=r2}
    if(p.cloth)off+=p.n*3;
    N.fill(0);const F=p.f;for(let i=0;i<F.length;i+=3){const A=F[i]*3,C=F[i+1]*3,E=F[i+2]*3,ux=X[C]-X[A],uy=X[C+1]-X[A+1],uz=X[C+2]-X[A+2],vx=X[E]-X[A],vy=X[E+1]-X[A+1],vz=X[E+2]-X[A+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;N[A]+=nx;N[A+1]+=ny;N[A+2]+=nz;N[C]+=nx;N[C+1]+=ny;N[C+2]+=nz;N[E]+=nx;N[E+1]+=ny;N[E+2]+=nz}
    for(let i=0;i<N.length;i+=3){const l=1/(Math.hypot(N[i],N[i+1],N[i+2])||1);N[i]*=l;N[i+1]*=l;N[i+2]*=l}
    g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}}
function path(c,k){const m=c.arcs??={},id=k.join();return m[id]??=Array.from({length:49},(_,i)=>{pose(c,k[0],k[3]+(k[4]-k[3])*i/48);return at(k[0],k[1],k[2])})}
let shown='';const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function draw(cv,id,t,view={},step=-1){const c=clips[id]?.c,S=CLIPS[id];if(!c)return false;const w=cv.width,h=cv.height;
  const mk=S.steps[step],way=mk?.arc&&path(c,mk.arc),T=pose(c,'T',t),U=pose(c,'U',t);if(shown!=id+t){dress(c,'T',T);dress(c,'U',U);shown=id+t}
  if(R.domElement.width!=w||R.domElement.height!=h)R.setSize(w,h,false);
  const q=at('T','pelvis',[0,0,1]).add(at('U','pelvis',[0,0,1])).multiplyScalar(.5),m=new V(S.mid[0]*.5+q.x*.5,S.mid[1]*.5+q.y*.5,S.mid[2]),rd=Math.PI/180,a=(S.az+(view.az||0))*rd,e=Math.max(2,Math.min(86,S.el+(view.el||0)))*rd,as=w/h,nr=mk?.near,Z=cv.zm??={u:0,c:[0,0,0],d:0,n:0},now=performance.now(),ez=calm||!Z.n?1:1-Math.exp(-Math.min(.1,(now-Z.n)/1000)*7);
  // a step with `near` brings the camera in on one spot, for grips; it glides there and back
  let far=0;if(nr){if(Z.u<.01){Z.c=nr.slice(1);Z.d=nr[0]}else{Z.c=Z.c.map((v,i)=>v+(nr[i+1]-v)*ez);far=Math.hypot(...Z.c.map((v,i)=>v-nr[i+1]))+Math.abs(nr[0]-Z.d);Z.d+=(nr[0]-Z.d)*ez}}
  const go=nr?1:0;Z.u+=(go-Z.u)*ez;if(Math.abs(go-Z.u)<.003)Z.u=go;Z.n=now;if(Z.u!=go||far>.004){const tk=cv.tk={};requestAnimationFrame(()=>{if(cv.tk===tk&&cv.isConnected)draw(cv,id,t,view,step)})}else cv.tk=null;
  if(Z.u)m.lerp(new V(...Z.c),Z.u);const d=(S.dist*(1-Z.u)+Z.d*Z.u)*(as<1.25?1.25/as:1);
  cam.aspect=as;cam.position.set(m.x+Math.cos(a)*Math.cos(e)*d,m.y+Math.sin(a)*Math.cos(e)*d,m.z+Math.sin(e)*d);cam.lookAt(m);cam.updateProjectionMatrix();cam.updateMatrixWorld();
  // the light stays over the viewer's left shoulder, so folds always show
  sun.position.set(m.x+Math.cos(a-.75)*3,m.y+Math.sin(a-.75)*3,4.6);sun.target.position.set(m.x,m.y,.5);sun.target.updateMatrixWorld();
  R.render(scene,cam);const g=cv.getContext('2d');g.drawImage(R.domElement,0,0);
  const s=S.steps[step];if(s){const px=p=>{const v=p.clone().project(cam);return[(v.x+1)/2*w,(1-v.y)/2*h]},k=w/720,stroke=(lw,col,f)=>{g.lineWidth=lw;g.strokeStyle=g.fillStyle=col;g.beginPath();f()};g.lineCap=g.lineJoin='round';
    if(way){const q=way.map(px),E=q[48],n=Math.atan2(E[1]-q[44][1],E[0]-q[44][0]),l=20*k+5;for(const[lw,o]of[[13*k+3,'rgba(255,255,255,.9)'],[7*k+2,'#d3122f']])stroke(lw,o,()=>{q.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));for(const z of[-1,1]){g.moveTo(...E);g.lineTo(E[0]-Math.cos(n+z*.62)*l,E[1]-Math.sin(n+z*.62)*l)}g.stroke()})}
    if(s.ring){const p=at(s.ring[0],s.ring[1],s.ring[2]),[x,y]=px(p),r=s.ring[3]/(2*Math.tan(cam.fov*rd/2)*cam.position.distanceTo(p))*h;for(const[l,o]of[[9*k+2,'rgba(255,255,255,.9)'],[5*k+1,'#d3122f']])stroke(l,o,()=>{g.arc(x,y,r,0,7);g.stroke()})}
    if(s.arrow){const p=at(s.arrow[0],s.arrow[1],s.arrow[2]),z=new V(...s.arrow[3]),o=s.ring&&s.ring[1]==s.arrow[1]?s.ring[3]*1.1/z.length():0,A=px(p.clone().addScaledVector(z,o)),E=px(p.clone().addScaledVector(z,o+1)),n=Math.atan2(E[1]-A[1],E[0]-A[0]),l=22*k+5;
      for(const[lw,o]of[[15*k+3,'rgba(255,255,255,.9)'],[9*k+2,'#d3122f']])stroke(lw,o,()=>{g.moveTo(...A);g.lineTo(...E);for(const q of[-1,1]){g.moveTo(...E);g.lineTo(E[0]-Math.cos(n+q*.62)*l,E[1]-Math.sin(n+q*.62)*l)}g.stroke()})}}
  return true}
window.FIG={has:id=>!!CLIPS[id],load,draw,dur:id=>CLIPS[id].dur,key:id=>CLIPS[id].key,steps:id=>CLIPS[id].steps,cap:()=>''};
}
