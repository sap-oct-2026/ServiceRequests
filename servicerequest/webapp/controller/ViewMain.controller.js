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
        },

        activateFields: function() {
            MessageToast.show("Activar");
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