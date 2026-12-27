# brings the voice clips home from branch jey-films-voice into v/
cd /home/user/skippy && git fetch -q origin jey-films-voice && git archive FETCH_HEAD v | tar -x -C /home/user/jf && ls /home/user/jf/v | wc -l
