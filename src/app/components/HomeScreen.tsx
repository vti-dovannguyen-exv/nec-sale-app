import OriginalComponent from '../../imports/商品選択';

interface HomeScreenProps {
  onDineInClick: () => void;
  onTakeoutClick: () => void;
}

export default function HomeScreen({ onDineInClick, onTakeoutClick }: HomeScreenProps) {
  return (
    <div className="relative size-full">
      {/* Invisible overlay buttons for clicking */}
      <button 
        onClick={onDineInClick}
        className="absolute left-[calc(50%-440px)] top-[calc(50%-60px)] cursor-pointer z-10 size-[400px] hover:opacity-90 transition-opacity"
        aria-label="店内で食べる"
      />
      <button 
        onClick={onTakeoutClick}
        className="absolute left-[calc(50%+40px)] top-[calc(50%-60px)] cursor-pointer z-10 size-[400px] hover:opacity-90 transition-opacity"
        aria-label="お持帰り"
      />
      {/* Original design */}
      <OriginalComponent />
    </div>
  );
}
