sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
    "use strict";

    return Controller.extend("training.fiori.servicerequest.controller.ViewMain", {
        
        onInit() {

            const ITModel = new JSONModel();

            this.getView().setModel(ITModel);

            ITModel.attachRequestCompleted(() => {

                const oFirstRequest = ITModel.getProperty("/requests/0");

                //MessageToast.show(oFirstRequest.status);

            });

            ITModel.loadData("/model/IT-Requests.json");


            const oAddressPanelModel = new JSONModel({
                id: 1,
                title: "Laptop will not start",
                category: "Hardware",
                priority: "High",
                status: "Open"
            });

            this.getView().setModel(oAddressPanelModel, "SRmodel");

        },

        onNamePress(oEvent) {

            const context = oEvent.getSource().getBindingContext();
            const user = context.getObject();



            // const adressText = `Street: ${user.address.street}, City: ${user.address.city}`;
            // this.byId("textMessage").setText(adressText);

            //this.getView().getModel("ap").setProperty("/visibility", true);
            this.getView().getModel("SRModel").setProperty("/address", user.address);
        },

        onClosePanel() {
            this.byId("detailsPanel").setVisible(false);
            
            //this.getView().getModel("SRModel").setProperty("/visibility", false);
        },

        onEdit() {
            this.activateFields();
            MessageToast.show("Edit mode active");
            checkInputField();
        },

        activateFields: function() {

            this.byId("inputTitle").setProperty("editable", true);
            this.byId("inputCategory").setProperty("editable", true);
            this.byId("inputPriority").setProperty("editable", true);
            this.byId("inputStatus").setProperty("editable", true);
        },

        deactivateFields: function(){

            this.byId("inputTitle").setProperty("editable", false);
            this.byId("inputCategory").setProperty("editable", false);
            this.byId("inputPriority").setProperty("editable", false);
            this.byId("inputStatus").setProperty("editable", false);
        },

        onCancel: function(){
            this.deactivateFields();
            MessageToast.show("Edit mode off");            
        },

        checkInputField: function() {
            const inputTitle = this.byId("inputTitle");
            const inputCategory = this.byId("inputCategory");
            const inputPriority = this.byId("inputPriority");
            const inputStatus = this.byId("inputStatus");

            
            const ckeckInputTitle = inputTitle.getValue().trim();
            const checkInputCategory = inputCategory.getSelectedKey();

            // if (employeeName.length === 0) {
            if (!ckeckInputTitle) {
                
                inputTitle.setValueState("Error");
                inputTitle.setValueStateText("Field cannot be empty!");
                inputTitle.focus();

                //checkStatusObject.setText("Name required");
                //checkStatusObject.setState("Error");
                
                return;
            }

            MessageToast.show("Valid data entry");
            //employeeNameInput.setValueState("None");
            
            //checkStatusObject.setText("Details valid");
            //checkStatusObject.setState("Success");

            //MessageToast.show(`${employeeName} from ${selectedDepartment}`);
        },

        onRequestSelect: function (oEvent) {
            const oSelectedItem = oEvent.getParameter("listItem");
            const oContext = oSelectedItem.getBindingContext();

            this.byId("requestDetailsPanel").bindElement({
                path: oContext.getPath()
            });

            //MessageToast.show("Status: " + oContext.getProperty("status"));
            //console.log(oContext.getProperty("status"));

            this.byId("detailsPanel").setVisible(true);   
            this.byId("buttonEdit").setEnabled(true);
            this.byId("buttonDelete").setEnabled(true);
            this.deactivateFields();
        }
        

    });
});