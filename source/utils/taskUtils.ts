import Toast from "react-native-toast-message";
import { TASK_TYPE } from "../assets/data/taskData"


export const recordTypeLabels: Record<string, string> = {
  clearanceShipment: "Clearance Shipment",
  freightShipment: "Freight Shipment",
  otherShipmentDocumentation:"Documentation",
  otherShipmentTransport:"Transport",
  otherShipmentCustoms:"Customs",
  otherShipmentWarehouse:"Warehouse",
  transportShipment: "Transport Shipment",
  si:"SI",
  careerBooking:"Carrier Booking",
  compliance: "Compliance",
  carrierRelease: "Carrier Release",
  declaration: "Declaration",
  loads: "Loads",
  priceBookTemplate: "Price Book Template",
  
};
// only task start/complete/cancel operations can be performed when task Status is New/In Progress
export const isTaskDoAble=(status:string)=>{
    return status =="New" || status=="In Progress"
  }

// for show/hide of button in taskDetail screen (that is only visible for APPOINTMENT tasks)
  export const shouldShowCheckInOutButton = (taskType:string, taskStatus:string,haveCheckOut:boolean) => {
    console.log("haveCheckOut ",haveCheckOut);
    
    return taskType===TASK_TYPE.APPOINTMENT  && haveCheckOut==false;
  }
// for showing operation specific custom messages
  export const operationAlertMessage=(message:string)=>{
    Toast.show({
      type: 'error',
      text1: 'Note',
      text2: `${message}`,
    });
  }