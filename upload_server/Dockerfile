FROM golang:1.22.3-alpine
WORKDIR /app
COPY go.mod .
COPY main.go .
RUN go build -o server main.go
RUN mkdir -p /app/uploads
EXPOSE 8080
CMD ["./server"]