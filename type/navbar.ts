export const navbar = {
  public: [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Properties",
      href: "/properties",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ],

  customer: [
    {
      label: "Home",
      href: "/customer/dashboard",
    },
    {
      label: "Properties",
      href: "/properties",
    },
    {
      label: "Bookings",
      href: "/customer/bookings",
    },
    {
      label: "Wishlist",
      href: "/customer/wishlist",
    },
    {
      label: "Profile",
      href: "/customer/profile",
    },
  ],
};

export type LoginFormProps = {
  email: string;
  password: string;
};

export interface RegisterFormProps {
  avatar: FileList;
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}