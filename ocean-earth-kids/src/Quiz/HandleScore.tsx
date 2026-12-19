import { useEffect, useState } from 'react';

import { supabase } from '../components/SupabaseClient';

import fishImg from '../assets/fish.png';

interface DisplayScoreProps {
  difficulty: number;
  setDifficulty: React.Dispatch<React.SetStateAction<number>>;
}

export function useFish() {
  const [numFish, setNumFish] = useState(0);

  useEffect(() => {
    const loadFish = async () => {
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user) {
        console.error(userError);
        return;
      }

      const { data, error: dataRetrievalError } = await supabase
        .from('profiles')
        .select('num_fish')
        .eq('user_id', user.id)
        .single();

      if (dataRetrievalError) {
        console.error(dataRetrievalError);
        return;
      }

      setNumFish(data.num_fish ?? 0);
    };

    loadFish();
  }, []);

  const addFish = async (userId: string) => {
    const { data, error: addFishError } = await supabase
      .from('profiles')
      .update({ num_fish: numFish + 1 })
      .eq('user_id', userId);

    if (addFishError) {
      console.error(addFishError);
      return;
    }

    setNumFish(numFish + 1);
  };

  const removeFish = async (userId: string) => {
    const { data, error: removeFishError } = await supabase
      .from('profiles')
      .update({ num_fish: Math.max(numFish - 1, 0) })
      .eq('user_id', userId);

    if (removeFishError) {
      console.error(removeFishError);
      return;
    }

    setNumFish(Math.max(numFish - 1, 0));
  };

  const DisplayFish = () => {
    return (
      <div aria-hidden='true'>
        {Array.from({ length: numFish }, (_, index) => {
          // Stable swim paths keep existing fish in place when the score changes.
          const duration = 10 + ((index * 7) % 9);
          const phase = (0.55 + index * 0.618) % 1;
          return (
            <img
              key={index}
              className='fish'
              src={fishImg}
              alt=''
              style={{
                bottom: `${20 + ((index * 23 + 28) % 50)}%`,
                animationDelay: `${-phase * duration}s`,
                animationDuration: `${duration}s`,
              }}
            />
          );
        })}
      </div>
    );
  };

  const DisplayScore = ({ difficulty, setDifficulty }: DisplayScoreProps) => {
    const difficultyChoices = [1, 2, 3];
    const difficulties = ['Easy', 'Medium', 'Hard'];

    return (
      <>
        <div className='scoreboard'>Score: {numFish} fish</div>

        <div className='difficulty-button-container'>
          {difficultyChoices.map((difficultyChoice) => (
            <button
              key={difficultyChoice}
              className={`difficulty-button ${difficulty === difficultyChoice ? ' selected' : ''}`}
              onClick={() => setDifficulty(difficultyChoice)}
            >
              {difficulties[difficultyChoice - 1]}
            </button>
          ))}
        </div>
      </>
    );
  };

  return { addFish, removeFish, DisplayFish, DisplayScore };
}
