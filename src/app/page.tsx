import { TicTacToeGame } from "@/components/TicTacToeGame";

const Home = () => {
  return (
    <main className="flex flex-1 items-center justify-center bg-zinc-50 p-4 dark:bg-zinc-950">
      <TicTacToeGame />
    </main>
  );
};

export default Home;
