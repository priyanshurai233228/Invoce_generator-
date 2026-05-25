import "react";
import "animate.css";
import { Heart, Minus, Plus, Printer } from "lucide-react";
import moment from "moment";
import {
  Drawer,
  Form,
  Input,
  Tooltip,
  Button,
  DatePicker,
  Select,
  Space,
  InputNumber,
  Divider,
} from "antd";
import "./App.css";
import "./index.css";
import { useState } from "react";

export default function App() {
  const [open, setOpen] = useState(false);
  const [invoice, setInvoice] = useState(null);
  const [form] = Form.useForm();
  const handleClose = () => {
    setOpen(false);
    form.resetFields();
  };

  const generate = (value) => {
    value.date = value.date.format("DD/MM/YYYY");
    value.dueDate = moment(value.dueDate).format("DD MMM YYYY");
    value.products = value.products.map((product) => ({
      ...product,
      total: product.Qty * product.Rate,
    }));
    value.subTotal = value.products.reduce(
      (acc, product) => acc + product.total,
      0,
    );
    value.gstAmount = (value.subTotal * value.gstRate) / 100;
    value.totalAmount = value.subTotal + value.gstAmount;
    setInvoice(value);
    handleClose();
    console.log(value);
  };
  const schema = [
    {
      label: "Invoice No",
      name: "InvoiceNo",
      required: true,
    },
    {
      label: "Date",
      name: "date",
      required: true,
    },
    {
      label: "Gst Rate",
      name: "gstRate",
      required: true,
    },
    {
      label: "Company name",
      name: "CompanyName",
      required: true,
    },
    {
      label: "Company Email",
      name: "CompanyEmail",
      required: true,
    },
    {
      label: "Company Address",
      name: "CompanyAddress",
      required: true,
    },
    {
      label: "Company State",
      name: "CompanyState",
      required: true,
    },
    {
      label: "Company Country",
      name: "CompanyCountry",
      required: true,
    },
    {
      label: "Company Pincode",
      name: "CompanyPincode",
      required: true,
    },
    {
      label: "Company-Gst-Number",
      name: "CompanyGst",
      required: true,
    },
    {
      label: "User name",
      name: "UserName",
      required: true,
    },
    {
      label: "User-Company-name",
      name: "UserCompany",
      required: true,
    },
    {
      label: "User Email",
      name: "UserEmail",
      required: true,
    },
    {
      label: "User Address",
      name: "UserAddress",
      required: true,
    },
    {
      label: "User State",
      name: "UserState",
      required: true,
    },
    {
      label: "User Country",
      name: "UserCountry",
      required: true,
    },
    {
      label: "User Pincode",
      name: "UserPincode",
      required: true,
    },
    {
      label: "Choose Payment Method",
      name: "paymentMethod",
      required: true,
      options: [
        {
          label: "Bank ",
          value: "Bank",
        },
        {
          label: "upi ",
          value: "upi",
        },
      ],
    },
    {
      label: "Transaction id",
      name: "transactionId",
      required: true,
    },
    {
      label: "Due Date",
      name: "dueDate",
      required: true,
    },
  ];
  return (
    <div className="bg-secondary min-h-screen print:min-h-0 py-4 print:bg-light print:py-0 print:pt-4">
      <div className="mx-auto bg-light w-[210mm] min-h-[297mm] p-4 shadow-lg print:shadow-none print:m-0">
        <div className="flex justify-between items-start border-b pb-6 ">
          <div  >
            <h1 className="text-2xl font-bold text-gray-800">INVOICE</h1>
            <p className="text-sm text-gray-500 mt-1">
              #inv-{invoice?.InvoiceNo || "0001"}
            </p>
            <p className="text-sm text-gray-500">
              Date: {invoice?.date || " 01 Jan 2026"}
            </p>
          </div>

          <div className="text-right">
            <h2 className="text-lg font-semibold text-gray-800">
              {invoice?.CompanyName.toUpperCase() ||
                "ABC Solutions Pvt Ltd".toUpperCase()}
            </h2>
            <p className="text-sm text-gray-500">
              {invoice?.CompanyEmail || "abc@gmail.com"}
            </p>
            <p className="text-sm text-gray-500">
              {invoice?.CompanyAddress || "New Delhi, India – 110001"}
            </p>
            <p className="text-sm text-gray-500">
              {invoice?.CompanyState || "New Delhi"}
            </p>
            <p className="text-sm text-gray-500">
              {invoice?.CompanyCountry || "India"},
              {invoice?.CompanyPincode || "111110"}
            </p>
            <p className="text-sm text-gray-500 pb-1">
              GSTIN: {invoice?.CompanyGst || "00000000003203"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mt-3">
          <div>
            <h3 className="text-sm font-semibold text-gray-600 mb-2">
              BILL TO
            </h3>
            <p className="text-sm font-medium text-gray-800">
              {invoice?.UserName.toUpperCase() || "Jonny".toUpperCase()}
            </p>
            <p className="text-sm text-gray-500">
              {invoice?.UserCompany || "XYZ Enterprises"}
            </p>
            <p className="text-sm text-gray-500">
              {invoice?.UserAddress || "456 Client Road"}
            </p>
            <p className="text-sm text-gray-500">
              {invoice?.UserState || "Mumbai"},{invoice?.UserCountry || "India"}
              -{invoice?.UserPincode || " 400001"}
            </p>
            <p className="text-sm text-gray-500">
              Email:{invoice?.UserEmail || "client@example.com"}
            </p>
          </div>

          <div className="text-right">
            <h3 className="text-sm fw-semibold fs-3 text-gray-600 mb-2">
              PAYMENT DETAILS
            </h3>
            <p className="text-sm text-gray-500">
              Payment Method:{invoice?.paymentMethod || "Bank Transfer"}
            </p>
            <p className="text-sm text-gray-500">
              Reference ID: {invoice?.transactionId || "PAY123456"}
            </p>
            <p className="text-sm text-gray-500">
              Due Date: {invoice?.dueDate || "10 Jan 2026"}
            </p>
          </div>
        </div>

        <div className="mt-3">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-100 text-left text-sm text-gray-600">
                <th className="p-3 border">Description</th>
                <th className="p-3 border text-right">Qty</th>
                <th className="p-3 border text-right">Rate</th>
                <th className="p-3 border text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="text-sm text-gray-700">
              {invoice?.products.map((products, index) => (
                <tr key={index}>
                  <td className="p-3 border">{products.Item}</td>
                  <td className="p-3 border text-right">{products.Qty}</td>
                  <td className="p-3 border text-right">
                    ₹{products.Rate.toLocaleString()}
                  </td>
                  <td className="p-3 border text-right">
                    ₹{products.total.toLocaleString()}
                  </td>
                </tr>
              ))}

              <tr>
                <td className="p-3 border">GST ({invoice?.gstRate || 0})%</td>
                <td className="p-3 border text-right">—</td>
                <td className="p-3 border text-right">—</td>
                <td className="p-3 border text-right">
                  {invoice?.gstAmount || 0}
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="flex justify-end mt-2">
          <div className="w-1/3">
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-gray-800">
                {invoice?.subTotal.toLocaleString() || "0000"}
              </span>
            </div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Tax</span>
              <span className="text-gray-800">
                {invoice?.gstAmount.toLocaleString() || "0000"}
              </span>
            </div>
            <div className="flex justify-between text-base font-semibold border-t pt-2">
              <span>Total</span>
              <span>₹{invoice?.totalAmount.toLocaleString() || "00"}</span>
            </div>
          </div>
        </div>

        <div className="mt-3 text-center border-t pt-2 text-sm text-gray-500">
          <p>Thank you for your golden Time.</p>
          <Heart
            className="mx-auto rounded-5 m-1"
            style={{ backgroundColor: "red", color: "whitesmoke" }}
          />
          <p className="mt-1">
            <b>Please visit Again.</b>
          </p>
        </div>
      </div>
      <div className="print:hidden fixed  top-1/3 left-0 bg-white rounded-r-lg p-2 flex flex-col gap-4  ">
        <Tooltip title="Create Invoice" className='!print:hidden'>
          <button
            className="bg-blue-500 text-white p-2 rounded hover:scale-105 transition duration-300 active:scale-95 shadow "
            onClick={() => setOpen(true)}
          >
            <Plus />
          </button>
        </Tooltip>

        <Tooltip title="Print  your Invoice">
          <button
            onClick={() => window.print()}
            // onClick={()=>window.alert("clicked")}
            className=" bg-blue-500 text-white p-2 rounded hover:scale-105 transition duration-300 active:scale-95 shadow"
          >
            <Printer />
          </button>
        </Tooltip>
      </div>
      <Drawer
        open={open}
        onClose={handleClose}
        title="Build Your invoice"
        size={720}
      >
        <div>
          <Form form={form} layout="vertical" onFinish={generate}>
            {schema.map((item, index) => {
              if (item.name === "gstRate") {
                return (
                  <Form.Item
                    label={<h1 className="fw-bold fs-6">{item.label}</h1>}
                    key={index}
                    name={item.name}
                    rules={[{ required: true }]}
                  >
                    <InputNumber size="large" className="w-100" />
                  </Form.Item>
                );
              }
              if (item.name === "date" || item.name === "dueDate") {
                return (
                  <Form.Item
                    label={<h1 className="fw-bold fs-6">{item.label}</h1>}
                    key={index}
                    name={item.name}
                    rules={[{ required: true }]}
                  >
                    <DatePicker size="large" className="w-100" />
                  </Form.Item>
                );
              }
              if (item.name === "paymentMethod") {
                return (
                  <Form.Item
                    label={<h1 className="fw-bold fs-6">{item.label}</h1>}
                    key={index}
                    name={item.name}
                    rules={[{ required: true }]}
                  >
                    <Select
                      size="large"
                      className="w-100"
                      options={item.options}
                      placeholder="Select Payment Method"
                    />
                  </Form.Item>
                );
              }
              return (
                <Form.Item
                  label={<h1 className="fw-bold fs-6">{item.label}</h1>}
                  key={index}
                  name={item.name}
                  rules={[{ required: true }]}
                >
                  <Input size="large" />
                </Form.Item>
              );
            })}
            <Divider>
              <h1 className="fs-5 fw-bold">Invoice Items</h1>
            </Divider>
            <Form.List name="products">
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }) => (
                    <Space
                      key={key}
                      style={{ display: "flex", marginBottom: 8 }}
                      align="baseline"
                      className="col-span-2"
                    >
                      <Form.Item
                        {...restField}
                        name={[name, "Item"]}
                        rules={[
                          { required: true, message: "Missing Item name" },
                        ]}
                      >
                        <Input placeholder="Item Name" size="large" />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, "Qty"]}
                        rules={[
                          { required: true, message: "Missing Quantity" },
                        ]}
                      >
                        <InputNumber
                          placeholder="Quantity"
                          size="large"
                          className="w-100"
                        />
                      </Form.Item>
                      <Form.Item
                        {...restField}
                        name={[name, "Rate"]}
                        rules={[{ required: true, message: "Missing Rate" }]}
                      >
                        <InputNumber
                          placeholder="Rate"
                          className="w-100"
                          size="large"
                        />
                      </Form.Item>
                      <Minus onClick={() => remove(name)} />
                    </Space>
                  ))}
                  <Form.Item>
                    <Button
                      type="dashed"
                      onClick={() => add()}
                      block
                      icon={<Plus />}
                    >
                      Add Product
                    </Button>
                  </Form.Item>
                </>
              )}
            </Form.List>
            <Form.Item>
              <Button size="large" htmlType="submit" type="primary">
                Generate
              </Button>
            </Form.Item>
          </Form>
        </div>
      </Drawer>
    </div>
  );
}
