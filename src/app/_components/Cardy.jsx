import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const Cardy = (props) => {
  const movie = props.movie;
  const url = props.url;
  const func = props.func;
  return (
    <Card className="w-50 h-fit p-5 hover:shadow-2xl">
      <img className="w-40 h-60 rounded-md" src={url} />
      <div className="text-[20px] font-bold">•{movie}</div>
      <Button onClick={func} className="w-20 h-6 text-[10px] font-bold">
        DELETE
      </Button>
    </Card>
  );
};

export default Cardy;
