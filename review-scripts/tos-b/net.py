import fcntl,socket,struct
s=socket.socket(socket.AF_INET,socket.SOCK_DGRAM)
def up(n): fcntl.ioctl(s,0x8914,struct.pack('16sH14s',n,0x1|0x8|0x40,b''))
up(b'lo')
fcntl.ioctl(s,0x8916,struct.pack('16sHH4s8s',b'lo:1',2,0,socket.inet_aton('9.9.9.9'),b''))
fcntl.ioctl(s,0x891c,struct.pack('16sHH4s8s',b'lo:1',2,0,socket.inet_aton('255.255.255.255'),b''))
up(b'lo:1')
