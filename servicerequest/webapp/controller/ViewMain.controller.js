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

                MessageToast.show(oFirstRequest.title);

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

            MessageToast.show("Hi " + user.name);

            // const adressText = `Street: ${user.address.street}, City: ${user.address.city}`;
            // this.byId("textMessage").setText(adressText);

            //this.getView().getModel("ap").setProperty("/visibility", true);
            this.getView().getModel("SRModel").setProperty("/address", user.address);
        },

        onClosePanel() {
            this.getView().getModel("SRModel").setProperty("/visibility", false);
        },

        onRequestSelect: function (oEvent) {
            const oSelectedItem = oEvent.getParameter("listItem");
            const oContext = oSelectedItem.getBindingContext();

            this.byId("requestDetailsPanel").bindElement({
                path: oContext.getPath()
            });
        }


    });
});