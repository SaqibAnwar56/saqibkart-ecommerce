const styles = {
  info: "bg-blue-100 text-blue-800 border-blue-300",
  danger: "bg-red-100 text-red-800 border-red-300",
  success: "bg-green-100 text-green-800 border-green-300",
};

const Message = ({ variant = "info", children }) => (
  <div className={`border rounded-md px-4 py-3 my-3 text-sm ${styles[variant]}`}>
    {children}
  </div>
);

export default Message;
