import { BodySm } from '@/shared/components/atoms/Typography';
import IncreaseProductCountBtn from './IncreaseProductCountBtn';
import DecreaseProductCountBtn from './DecreaseProductCountBtn';
import DeleteProductBtn from './DeleteProductBtn';

export default function ProductBtns({
  count,
  deleteEvent,
  incrementEvent,
  decrementEvent,
  title,
}: {
  count: number;
  title?: string;
  deleteEvent: () => void;
  incrementEvent: () => void;
  decrementEvent: () => void;
}) {
  return (
    <div className="flex gap-4 items-center">
      <IncreaseProductCountBtn onClick={incrementEvent}>
        {count === 1 && title}
      </IncreaseProductCountBtn>
      <BodySm>{count}</BodySm>
      {count >= 1 ? (
        <DeleteProductBtn onClick={deleteEvent} />
      ) : (
        <DecreaseProductCountBtn onClick={decrementEvent} />
      )}
    </div>
  );
}
