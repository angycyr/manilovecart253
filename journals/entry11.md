# Week 11


[back to ReadME](https://github.com/angycyr/manilovecart253/tree/main/a_talisman_4_angy/prototype1) <br>
idk if you want to go back, thats a lot of reading... <br>
 
 ## pre-presentation debrief (at laval)

presentations today! i want to implement the stroke order feature. i think it would be make the project itself seenm more legitimate since it can kind off pass off as more educational. <br>

i went through a list of well meaning words in chinsese and picked ones that had relatively not too many strokes. i choose 平安, which means safety // well-being. it also has heavy connotations towards avoiding external kinds of evil by having a calm mind // settle heart // peace and quiet. <br> 

i'll have strokes come out one by one. so i made an array with positions and they get feed into a line(). some of the coords are grouped up together since they hvae to appear at the same time. im using a for loop to print them all out. when the mouse releases, the index goes up and the next set of lines appears. previously, i had strokeOrder in draw, but that would cause the line to go over the ink while it was still drawing. it works pretty well now. <br> 

however, the program doesn't read how well the user has followed the line. for example, if they miss the double ink step, and do single line for it, they'll be a step behind and it gets overwhelming quite quickly. i think they're might be a solution with using loadPixel() to read the amount of grey guide lines covered but i don't think its responsive enough since everything is so thin and i would rather the user learn that restarting is better than attemping to remedy it. <br>

 
 ![banner](../images/ThisMortalBodyIsMyPurtagory.png)