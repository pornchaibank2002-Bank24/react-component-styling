import { TbMoodSad, TbAlertTriangle, TbAlertCircle, TbCircleCheck } from "react-icons/tb";
import styled from "@emotion/styled"

const variants = {
    error:   { bg: "#f6d3d3", Icon: TbMoodSad },
    warning: { bg: "#f7ddd0", Icon: TbAlertTriangle },
    info:    { bg: "#faf0d5", Icon: TbAlertCircle },
    success: { bg: "#daf5d7", Icon: TbCircleCheck },
  };

const alert = [
    {type: "error", message: "This is an error alert box"},
    {type: "warning", message: "This is a warning alert box"},
    {type: "info", message: "This is an info alert box"},
    {type: "success", message: "This is a success alert box"},
]

const AlertList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

// กล่อง alert แต่ละอัน: สีเปลี่ยนตาม prop type
const AlertBox = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 24px;
  border-radius: 8px;
  color: #333;
  background-color: ${(props) => variants[props.type].bg};

  p {
    margin: 0;
  }
`;

function Alert() {
    return(
        <AlertList>
            {alert.map((alert) => {
                const { Icon } = variants[alert.type];
                return (
                    <AlertBox key={alert.type} type={alert.type}>
                    <Icon size={24} />
                    <p>{alert.message}</p>
                    </AlertBox>
                )
            })}
        </AlertList>
    )
}

export default Alert;
